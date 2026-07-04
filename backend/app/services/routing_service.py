import math
from typing import List, Dict, Any
from ortools.constraint_solver import routing_enums_pb2
from ortools.constraint_solver import pywrapcp

def haversine_distance(lat1, lon1, lat2, lon2):
    """Calculate distance in km between two points."""
    R = 6371.0
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

class RoutingService:
    def create_data_model(self, warehouse_location: tuple, order_locations: List[tuple], num_vehicles: int):
        """Stores the data for the routing problem."""
        data = {}
        # Node 0 is the warehouse
        locations = [warehouse_location] + order_locations
        
        # Create distance matrix
        distance_matrix = []
        for i in range(len(locations)):
            row = []
            for j in range(len(locations)):
                dist = haversine_distance(locations[i][0], locations[i][1], locations[j][0], locations[j][1])
                # OR-Tools needs integers, so we scale by 1000 (meters)
                row.append(int(dist * 1000))
            distance_matrix.append(row)
            
        data['distance_matrix'] = distance_matrix
        data['num_vehicles'] = num_vehicles
        data['depot'] = 0
        return data

    def optimize_routes(self, warehouse_location: tuple, order_locations: List[tuple], order_ids: List[int], num_vehicles: int) -> Dict[str, Any]:
        """
        Solves the VRP and returns the assigned routes for each vehicle.
        order_locations matches order_ids 1:1.
        """
        if not order_locations or num_vehicles == 0:
            return {"routes": []}

        data = self.create_data_model(warehouse_location, order_locations, num_vehicles)
        
        manager = pywrapcp.RoutingIndexManager(len(data['distance_matrix']),
                                               data['num_vehicles'], data['depot'])
        routing = pywrapcp.RoutingModel(manager)

        def distance_callback(from_index, to_index):
            from_node = manager.IndexToNode(from_index)
            to_node = manager.IndexToNode(to_index)
            return data['distance_matrix'][from_node][to_node]

        transit_callback_index = routing.RegisterTransitCallback(distance_callback)
        routing.SetArcCostEvaluatorOfAllVehicles(transit_callback_index)

        # Add Distance constraint
        dimension_name = 'Distance'
        routing.AddDimension(
            transit_callback_index,
            0,  # no slack
            100000,  # vehicle maximum travel distance (100km max per vehicle in meters)
            True,  # start cumul to zero
            dimension_name)
        
        distance_dimension = routing.GetDimensionOrDie(dimension_name)
        distance_dimension.SetGlobalSpanCostCoefficient(100)

        # Setting first solution heuristic.
        search_parameters = pywrapcp.DefaultRoutingSearchParameters()
        search_parameters.first_solution_strategy = (
            routing_enums_pb2.FirstSolutionStrategy.PATH_CHEAPEST_ARC)
        
        # Set a time limit of 3 seconds so the API doesn't hang
        search_parameters.time_limit.seconds = 3

        solution = routing.SolveWithParameters(search_parameters)
        
        if solution:
            return self._format_solution(data, manager, routing, solution, order_ids)
        else:
            return {"error": "No solution found."}

    def _format_solution(self, data, manager, routing, solution, order_ids):
        """Extracts the solution into a readable format."""
        result = {"routes": [], "total_distance_km": 0}
        total_distance = 0
        
        for vehicle_id in range(data['num_vehicles']):
            index = routing.Start(vehicle_id)
            route_distance = 0
            route_orders = []
            
            while not routing.IsEnd(index):
                node_index = manager.IndexToNode(index)
                # If node_index > 0, it is an order (0 is depot)
                if node_index > 0:
                    route_orders.append(order_ids[node_index - 1])
                    
                previous_index = index
                index = solution.Value(routing.NextVar(index))
                route_distance += routing.GetArcCostForVehicle(
                    previous_index, index, vehicle_id)
            
            result["routes"].append({
                "vehicle_id": vehicle_id,
                "order_sequence": route_orders,
                "distance_km": route_distance / 1000.0
            })
            total_distance += route_distance
            
        result["total_distance_km"] = total_distance / 1000.0
        return result

routing_service = RoutingService()
