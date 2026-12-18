Set fso = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")
appDir = fso.GetParentFolderName(WScript.ScriptFullName)
electronExe = appDir & "\node_modules\electron\dist\electron.exe"

If fso.FileExists(electronExe) Then
    shell.CurrentDirectory = appDir
    shell.Run """" & electronExe & """ """ & appDir & """", 0, False
Else
    MsgBox "Electron is not installed yet in this folder." & vbCrLf & "Copy this file into your task_manager_laptop folder that has node_modules, or run npm install once.", 48, "Task Manager"
End If
