@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF) under one
@REM or more contributor license agreements.  See the NOTICE file
@REM distributed with this work for additional information
@REM regarding copyright ownership.  The ASF licenses this file
@REM to you under the Apache License, Version 2.0 (the
@REM "License"); you may not use this file except in compliance
@REM with the License.  You may obtain a copy of the License at
@REM
@REM    https://www.apache.org/licenses/LICENSE-2.0
@REM
@REM Unless required by applicable law or agreed to in writing,
@REM software distributed under the License is distributed on an
@REM "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
@REM KIND, either express or implied.  See the License for the
@REM specific language governing permissions and limitations
@REM under the License.
@REM ----------------------------------------------------------------------------

@REM ----------------------------------------------------------------------------
@REM Maven Start Up Batch script
@REM
@REM Required ENV vars:
@REM JAVA_HOME - location of a JDK home dir
@REM
@REM Optional ENV vars
@REM MAVEN_BATCH_ECHO - set to 'on' to enable the echoing of the batch commands
@REM MAVEN_BATCH_PAUSE - set to 'on' to wait for a key stroke before ending
@REM MAVEN_OPTS - parameters passed to the Java VM when running Maven
@REM     e.g. to debug Maven itself, use
@REM set MAVEN_OPTS=-Xdebug -Xrunjdwp:transport=dt_socket,server=y,suspend=y,address=8000
@REM MAVEN_SKIP_RC - flag to skip loading of mavenrc files
@REM ----------------------------------------------------------------------------

@IF "%MAVEN_BATCH_ECHO%" == "on"  echo %MAVEN_BATCH_ECHO%

@setlocal

@set ERROR_CODE=0

@REM To isolate internal variables from possible side effects, we use a prefix.
@set MC_PRG=%0
@set MC_ARGS=%*

@REM Check if we are running in an interactive session
@@set MC_INTERACTIVE=true
@if "%MAVEN_SKIP_RC%" == "true" goto skipRcPre
@if exist "%PROGRAMDATA%\mavenrc.cmd" call "%PROGRAMDATA%\mavenrc.cmd"
@if exist "%USERPROFILE%\mavenrc.cmd" call "%USERPROFILE%\mavenrc.cmd"
:skipRcPre

@REM ==== START VALIDATION ====
@if not "%JAVA_HOME%" == "" goto OkJHome

@echo.
@echo ERROR: JAVA_HOME is set to an invalid directory.
@echo JAVA_HOME = "%JAVA_HOME%"
@echo Please set the JAVA_HOME variable in your environment to match the
@echo location of your Java installation.
@goto error

:OkJHome
@if exist "%JAVA_HOME%\bin\java.exe" goto init

@echo.
@echo ERROR: JAVA_HOME is set to an invalid directory.
@echo JAVA_HOME = "%JAVA_HOME%"
@echo Please set the JAVA_HOME variable in your environment to match the
@echo location of your Java installation.
@goto error

:init
@REM Find the project base dir, i.e. the directory that contains the folder ".mvn".
@REM Fallback to current working directory if not found.

@set MAVEN_PROJECTBASEDIR=%MAVEN_BASEDIR%
@IF NOT "%MAVEN_PROJECTBASEDIR%"=="" goto endDetectBaseDir

@set EXEC_DIR=%CD%
@set W_PRG=%MC_PRG%
:nextTarget
@set "W_PRG_DIR=%~dp0"
@set "W_PRG_PATH=%~f0"
@set "MAVEN_PROJECTBASEDIR=%W_PRG_DIR%"

:findBaseDir
@IF EXIST "%MAVEN_PROJECTBASEDIR%\.mvn" goto endDetectBaseDir
@set "MAVEN_PROJECTBASEDIR=%MAVEN_PROJECTBASEDIR%.."
@set "MAVEN_PROJECTBASEDIR=%MAVEN_PROJECTBASEDIR%\."
@FOR /f "delims=" %%i IN ("%MAVEN_PROJECTBASEDIR%") DO @set "MAVEN_PROJECTBASEDIR=%%~fi"
@IF "%MAVEN_PROJECTBASEDIR:~-3%" == ":\." goto error
@goto findBaseDir

:endDetectBaseDir

@IF NOT EXIST "%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar" (
    @echo Couldn't find %MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar, please download it.
    @goto error
)

@set MAVEN_CMD_LINE_ARGS=%*
@set MAVEN_JAR="%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar"

@REM Execute Maven
"%JAVA_HOME%\bin\java.exe" %MAVEN_OPTS% -classpath %MAVEN_JAR% org.apache.maven.wrapper.MavenWrapperMain %MAVEN_CMD_LINE_ARGS%

@if ERRORLEVEL 1 goto error
@goto end

:error
@set ERROR_CODE=1

:end
@@endlocal & set ERROR_CODE=%ERROR_CODE%

@if %ERROR_CODE% neq 0 @exit /B %ERROR_CODE%
