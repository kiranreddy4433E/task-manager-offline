Set fso = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")
appDir = fso.GetParentFolderName(WScript.ScriptFullName)
launcher = appDir & "\Launch Task Manager.vbs"
electronExe = appDir & "\node_modules\electron\dist\electron.exe"
desktopPath = shell.SpecialFolders("Desktop")

If Not fso.FileExists(electronExe) Then
    MsgBox "Please put these files inside the task_manager_laptop folder that already has node_modules.", 48, "Task Manager"
    WScript.Quit 1
End If

Set shortcut = shell.CreateShortcut(desktopPath & "\Task Manager.lnk")
shortcut.TargetPath = "wscript.exe"
shortcut.Arguments = """" & launcher & """"
shortcut.WorkingDirectory = appDir
shortcut.Description = "Task Manager - Offline Date & Week Planner"
shortcut.IconLocation = electronExe & ",0"
shortcut.Save

MsgBox "Done! A 'Task Manager' icon is now on your Desktop." & vbCrLf & "Double-click it anytime to open the app with no Command Prompt.", 64, "Task Manager Shortcut Created"
