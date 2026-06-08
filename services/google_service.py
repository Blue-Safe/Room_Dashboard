import datetime
import os.path

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError

# If modifying these scopes, delete the file token.json.
SCOPES = ["https://www.googleapis.com/auth/calendar.readonly","https://www.googleapis.com/auth/tasks.readonly"]

def readCalendar():
  creds = None

  if os.path.exists("token.json"):
    creds = Credentials.from_authorized_user_file("token.json", SCOPES)

  if not creds or not creds.valid:
    if creds and creds.expired and creds.refresh_token:
      creds.refresh(Request())
    else:
      flow = InstalledAppFlow.from_client_secrets_file(
          "credentials.json", SCOPES
      )
      creds = flow.run_local_server(port=0)

    with open("token.json", "w") as token:
      token.write(creds.to_json())

  try:
    service = build("calendar", "v3", credentials=creds)

    now = datetime.datetime.now(tz=datetime.timezone.utc).isoformat()

    events_result = (
        service.events()
        .list(
            calendarId="primary",
            timeMin=now,
            maxResults=3,
            singleEvents=True,
            orderBy="startTime",
        )
        .execute()
    )

    events = events_result.get("items", [])

    data = {
      "events": []
    }

    if not events:
      print("No upcoming events found.")
      return data

    for event in events:
      start = event["start"].get("dateTime", event["start"].get("date"))

      if "T" in start:
        time = start[11:16]
      else:
        time = "All day"

      data["events"].append((event["summary"], time))

    return data

  except HttpError as error:
    print(f"An error occurred: {error}")
    return {
      "events": [],
      "error": str(error)
    }
def readTasks():
  """Shows basic usage of the Tasks API.
  Prints the title and ID of the first 10 task lists.
  """
  creds = None
  # The file token.json stores the user's access and refresh tokens, and is
  # created automatically when the authorization flow completes for the first
  # time.
  if os.path.exists("token.json"):
    creds = Credentials.from_authorized_user_file("token.json", SCOPES)
  # If there are no (valid) credentials available, let the user log in.
  if not creds or not creds.valid:
    if creds and creds.expired and creds.refresh_token:
      creds.refresh(Request())
    else:
      flow = InstalledAppFlow.from_client_secrets_file(
          "credentials.json", SCOPES
      )
      creds = flow.run_local_server(port=0)
    # Save the credentials for the next run
    with open("token.json", "w") as token:
      token.write(creds.to_json())

  try:
    service = build("tasks", "v1", credentials=creds)
    
    # Call the Tasks API
    results = service.tasklists().list(maxResults=10).execute()
    items = results.get("items", [])

    taskList = []
    taskList = results.get("items",[])

    tasklist_id = taskList[0]["id"]
    tasks = service.tasks().list(tasklist=tasklist_id).execute()

  # This is what the JS is expecting
  # {
  #     "tasks": [
  #         {"Name": "Final", "Due": "2026-05-10", "Priority": 2, "Complete": False},
  #         {"Name": "Take out Trash", "Due": "2026-05-12", "Priority": 2, "Complete": False},
  #         {"Name": "Clean room", "Due": "2026-05-13", "Priority": 1, "Complete": False},
  #         {"Name": "Pay Bills", "Due": "2026-05-14", "Priority": 3, "Complete": False}
  #     ]
  # }

    data = {
      "tasks": []
    }

    if not items:
      print("No task lists found.")
      return {
        "tasks": []
  }
    
    for task in tasks.get("items", []):
      taskData = {}
      taskData["Name"] = task.get("title","Untitlted")
      taskData["Due"] = task.get("due","No due date")
      taskData["Complete"] = task.get("status","No status")
      data["tasks"].append(taskData)
    print(data)

    return data
      
  except HttpError as err:
    print(err)
    return {
      "tasks": [],
      "error": str(err)
    }

if __name__ == "__main__":
  readCalendar()
  readTasks()
