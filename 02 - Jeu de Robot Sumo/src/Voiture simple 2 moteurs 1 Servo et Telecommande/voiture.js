radio.onReceivedNumber(function (receivedNumber) {
    commandReceived = receivedNumber
})
function afficherRadio () {
    basic.showNumber(radioNumber)
    numeroAffiche = true
}
// Bouton A : icône suivante
input.onButtonPressed(Button.A, function () {
    if (isMoteurSymetrique) {
        isMoteurSymetrique = false
    } else {
        isMoteurSymetrique = true
    }
})
// Boutons A+B : changement de radio
input.onButtonPressed(Button.AB, function () {
    if (numeroAffiche) {
        radioNumber = radioNumber == 1 ? 2 : 1
radio.setGroup(radioNumber)
        afficherRadio()
    } else {
        numeroAffiche = true
        afficherRadio()
    }
})
function afficherIcone () {
    basic.showIcon(icones[selection])
numeroAffiche = false
}
// Bouton B : icône précédente
input.onButtonPressed(Button.B, function () {
    if (isAngleInverse) {
        isAngleInverse = false
    } else {
        isAngleInverse = true
    }
})
// Réception d'une icône par radio
radio.onReceivedValue(function (name, value) {
    if (name == "icon") {
        selection = value
        afficherIcone()
    }
})
let isAngleInverse = false
let isMoteurSymetrique = false
let angleServo = 0
let commandReceived = 0
let numeroAffiche = false
// Démarrage
let selection = 0
let radioNumber = 0
let icones: number[] = []
afficherRadio()
radioNumber = 1
basic.showNumber(radioNumber)
radio.setGroup(radioNumber)
numeroAffiche = true
icones = [
IconNames.Heart,
IconNames.SmallHeart,
IconNames.Happy,
IconNames.Sad,
IconNames.Surprised,
IconNames.Silly,
IconNames.Confused,
IconNames.Asleep,
IconNames.Angry,
IconNames.Yes,
IconNames.No,
IconNames.Diamond,
IconNames.Square,
IconNames.Scissors,
IconNames.Pitchfork,
IconNames.Butterfly,
IconNames.Ghost,
IconNames.Skull,
IconNames.Cow,
IconNames.Duck,
IconNames.Rabbit,
IconNames.Tortoise,
IconNames.Giraffe,
IconNames.Snake
]
commandReceived = 99
let angleServoMax = 90
let angleServoPas = 3
wuKong.setServoAngle(wuKong.ServoTypeList._360, wuKong.ServoList.S0, angleServo)
basic.forever(function () {
    if (commandReceived == 3) {
        if (isMoteurSymetrique && !(isAngleInverse)) {
            wuKong.setMotorSpeed(wuKong.MotorList.M1, -100)
            wuKong.setMotorSpeed(wuKong.MotorList.M2, 100)
        } else if (isMoteurSymetrique && isAngleInverse) {
            wuKong.setMotorSpeed(wuKong.MotorList.M1, 100)
            wuKong.setMotorSpeed(wuKong.MotorList.M2, -100)
        } else if (!(isMoteurSymetrique) && !(isAngleInverse)) {
            wuKong.setMotorSpeed(wuKong.MotorList.M1, 100)
            wuKong.setMotorSpeed(wuKong.MotorList.M2, 100)
        } else if (!(isMoteurSymetrique) && isAngleInverse) {
            wuKong.setMotorSpeed(wuKong.MotorList.M1, -100)
            wuKong.setMotorSpeed(wuKong.MotorList.M2, -100)
        }
    } else if (commandReceived == 4) {
        if (isMoteurSymetrique && !(isAngleInverse)) {
            wuKong.setMotorSpeed(wuKong.MotorList.M1, 100)
            wuKong.setMotorSpeed(wuKong.MotorList.M2, -100)
        } else if (isMoteurSymetrique && isAngleInverse) {
            wuKong.setMotorSpeed(wuKong.MotorList.M1, -100)
            wuKong.setMotorSpeed(wuKong.MotorList.M2, 100)
        } else if (!(isMoteurSymetrique) && !(isAngleInverse)) {
            wuKong.setMotorSpeed(wuKong.MotorList.M1, -100)
            wuKong.setMotorSpeed(wuKong.MotorList.M2, -100)
        } else if (!(isMoteurSymetrique) && isAngleInverse) {
            wuKong.setMotorSpeed(wuKong.MotorList.M1, 100)
            wuKong.setMotorSpeed(wuKong.MotorList.M2, 100)
        }
    } else if (commandReceived == 1) {
        if (isMoteurSymetrique) {
            wuKong.setMotorSpeed(wuKong.MotorList.M1, -100)
            wuKong.setMotorSpeed(wuKong.MotorList.M2, -100)
        } else {
            wuKong.setMotorSpeed(wuKong.MotorList.M1, -100)
            wuKong.setMotorSpeed(wuKong.MotorList.M2, 100)
        }
    } else if (commandReceived == 2) {
        if (isMoteurSymetrique) {
            wuKong.setMotorSpeed(wuKong.MotorList.M1, 100)
            wuKong.setMotorSpeed(wuKong.MotorList.M2, 100)
        } else {
            wuKong.setMotorSpeed(wuKong.MotorList.M1, 100)
            wuKong.setMotorSpeed(wuKong.MotorList.M2, -100)
        }
    } else if (commandReceived == 7) {
        if (angleServo < angleServoMax) {
            angleServo = angleServo + angleServoPas
            wuKong.setServoAngle(wuKong.ServoTypeList._360, wuKong.ServoList.S0, angleServo)
        }
    } else if (commandReceived == 8) {
        let angleServoMin = 0
        if (angleServo > angleServoMin) {
            angleServo = angleServo - angleServoPas
            wuKong.setServoAngle(wuKong.ServoTypeList._360, wuKong.ServoList.S0, angleServo)
        }
    } else {
        wuKong.setMotorSpeed(wuKong.MotorList.M1, 0)
        wuKong.setMotorSpeed(wuKong.MotorList.M2, 0)
    }
})
