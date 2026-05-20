import os, requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("FACT_API_KEY")

limit = 1
url = "https://api.api-ninjas.com/v1/facts?"

def getFact():
    response = requests.get(url,headers={'X-Api-Key':API_KEY})
    if response.status_code == requests.codes.ok:
        print(response.text)
    else:
        print("Error:", response.status_code, response.text)
    
    return response.json()
    # return [{"fact": "TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST "}]