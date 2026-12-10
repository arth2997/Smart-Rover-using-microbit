// A = FORWARD
input.onButtonPressed(Button.A, function () {
    radio.sendString("F")
})
// Tilt LEFT
input.onGesture(Gesture.TiltLeft, function () {
    radio.sendString("L")
})
// A+B = STOP
input.onButtonPressed(Button.AB, function () {
    radio.sendString("S")
})
// B = BACKWARD
input.onButtonPressed(Button.B, function () {
    radio.sendString("B")
})
// Tilt RIGHT
input.onGesture(Gesture.TiltRight, function () {
    radio.sendString("R")
})
radio.setGroup(1)
