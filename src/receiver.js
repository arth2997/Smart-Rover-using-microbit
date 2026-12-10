/**
 * LEFT REAR MOTOR
 * 
 * P0 = IN1
 * 
 * P1 = IN2
 */
/**
 * RIGHT REAR MOTOR
 * 
 * P8 = IN3
 * 
 * P12 = IN4
 */
// Receive commands from remote Micro:bit
radio.onReceivedString(function (command) {
    if (command == "F") {
        basic.showLeds(`
            . . # . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
        forward()
    }
    if (command == "B") {
        backward()
    }
    if (command == "L") {
        turnLeft()
    }
    if (command == "R") {
        turnRight()
    }
    if (command == "S") {
        stopRover()
    }
})
function turnLeft () {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Forward, 100)
    motor.motorStop(motor.Motors.M2)
}
function stopRover () {
    motor.motorStopAll()
}
function backward () {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Reverse, 100)
    motor.MotorRun(motor.Motors.M2, motor.Dir.Forward, 100)
}
function turnRight () {
    motor.MotorRun(motor.Motors.M2, motor.Dir.Forward, 100)
    motor.motorStop(motor.Motors.M1)
}
function forward () {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Forward, 100)
    motor.MotorRun(motor.Motors.M2, motor.Dir.Reverse, 100)
}
radio.setGroup(1)
