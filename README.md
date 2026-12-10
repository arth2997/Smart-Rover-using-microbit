# Smart-Rover-using-microbit
Project Overview
The Smart Rover is a wireless remote-controlled robotic vehicle developed using BBC Micro:bit. It uses radio communication to receive commands from a separate Micro:bit remote controller and control the movement of the rover through a dual motor driver.
Extention LInk for DF Motordriver- github:lewfer/mb-motors
Project Objectives

Develop a wireless robotic vehicle.

Implement radio communication between two Micro:bit devices.

Control the movement of the rover using remote commands.

Understand motor control and embedded programming.

Hardware Components

BBC Micro:bit

Dual motor driver

DC geared motors

Robot chassis and wheels

Battery power supply

Connecting wires

Second Micro:bit for remote control

Technologies Used

Microsoft MakeCode

JavaScript

BBC Micro:bit Radio Communication

Motor Control Extension

Motor Connections

Micro:bit Pin

Motor Driver

P0

IN1

P1

IN2

P8

IN3

P12

IN4

Working Principle

The remote Micro:bit sends movement commands using radio communication. The receiver Micro:bit processes these commands and controls the motors.

Command

Action

F

Forward

B

Backward

L

Turn Left

R

Turn Right

S

Stop

Both Micro:bit devices must use the same radio group.

Software Features

Wireless remote control

Forward and backward movement

Left and right turning

Motor stop functionality

Radio-based command communication

Project Structure

src/receiver.js – Rover motor control and radio receiver code.

src/transmitter.js – Remote controller code (to be added).

docs/ – Hardware documentation.

images/ – Project photographs.

Project Status

Receiver-side programming completed. Transmitter code, hardware testing and project documentation will be added.

Developed As

Robotics Project – University of East London (UEL)
