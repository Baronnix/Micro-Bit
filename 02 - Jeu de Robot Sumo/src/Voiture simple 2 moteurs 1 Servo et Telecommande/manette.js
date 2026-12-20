function afficherRadio () {
    basic.showNumber(radioNumber)
    numeroAffiche = true
}
// Bouton A : icône suivante
input.onButtonPressed(Button.A, function () {
    if (numeroAffiche) {
        numeroAffiche = false
        afficherIcone()
    } else {
        selection = (selection + 1) % icones.length
        afficherIcone()
        radio.sendValue("icon", selection)
    }
})
// Boutons A+B : changement de radio
input.onButtonPressed(Button.AB, function () {
    if (numeroAffiche) {
        radioNumber = radioNumber == 1 ? 2 : 1
        joystickbit.Vibration_Motor(100)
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
    if (numeroAffiche) {
        numeroAffiche = false
        afficherIcone()
    } else {
        selection = (selection - 1 + icones.length) % icones.length
        afficherIcone()
        radio.sendValue("icon", selection)
    }
})
let icones: number[] = []
let numeroAffiche = false
let radioNumber = 0
// Démarrage
let selection = 0
afficherRadio()
radioNumber = 1
basic.showNumber(radioNumber)
joystickbit.initJoystickBit()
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
basic.forever(function () {
    if (joystickbit.getRockerValue(joystickbit.rockerType.X) < 10) {
        radio.sendNumber(4)
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.X) > 1010) {
        radio.sendNumber(3)
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.Y) < 10) {
        radio.sendNumber(2)
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.Y) > 1010) {
        radio.sendNumber(1)
    } else if (joystickbit.getButton(joystickbit.JoystickBitPin.P12)) {
        radio.sendNumber(5)
    } else if (joystickbit.getButton(joystickbit.JoystickBitPin.P13)) {
        radio.sendNumber(6)
    } else if (joystickbit.getButton(joystickbit.JoystickBitPin.P14)) {
        radio.sendNumber(7)
    } else if (joystickbit.getButton(joystickbit.JoystickBitPin.P15)) {
        radio.sendNumber(8)
    } else {
        radio.sendNumber(0)
    }
})
