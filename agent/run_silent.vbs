' Launches the agent with pythonw.exe (no console window).
' Double-click this file to start, or point a Startup-folder shortcut at it
' to auto-run on login.
Set objShell = CreateObject("WScript.Shell")
scriptDir = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName)
objShell.Run "pythonw.exe """ & scriptDir & "\capture_agent.py""", 0, False
