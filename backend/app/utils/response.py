from typing import Any

# SUCCESS 
def success_response(message:str, data: Any = None): 
    return {
        "status": "Success",
        "message": message,
        "data": data
    }

# ERROR
def error_response(message:str, details:Any = None): 
    return {
        "status": "Error",
        "message": message,
        "details": details
    }