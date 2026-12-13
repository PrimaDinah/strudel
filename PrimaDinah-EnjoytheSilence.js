/*
  @title Depeche Mode - Enjoy the Silence (cover)
  @by PrimaDinah
  @details Strudel cover - 113 bpm, C minor
*/

setcpm(113/4)

const drumFx = register('drumFx',(pat) => pat.gain("[.175 .275]*4").pan(".3 .5 .60 .75").delay(.05).color("purple"))
const bd = s("bd - - - ").bank("RolandTR808")
const drumrhythm1 = s("bd, - rim - rim, [hh - hh - ] [hh - hh!] [- hh! - ] [hh - hh - ]")
const drumrhythm2 = s("bd, [- [rim ~ rim] - rim ~ rim ~ rim]/2, [hh - hh - ] [hh - hh!] [- hh! - ] [hh - hh - ]")
const drumpat1 = drumrhythm1.bank("KR55").drumFx()
const drumpat2 = drumrhythm2.bank("mc303").drumFx()
const hit1 = note("<c4 eb4 bb3 g3>").sound("sbd").gain(.0275).pan("<0, -5, 0, 5>").color("purple")
const claps1 = stack(
  s("- - - cp:4").bank("RolandTR808").gain(.13).hpf(1000),
  s("- - - cp:5").bank("Alesishr16").gain(.1).hpf(1000)
  ).delaytime(rand.range(0.1, 0.2))
const claps2 = stack(
  s("- cp:5 - cp:4").bank("RolandTR808").gain(.13).hpf(1000),
  s("- cp:4 - cp:5").bank("Alesishr16").gain(.1).hpf(1000)
).delaytime(rand.range(0.1, 0.2))

const drums1 = stack(bd, hit1).color("purple") //no hihat + hit
const drums2 = stack(bd, drumpat1, hit1, claps1).color("purple") //hihat + hit
const drums3 = stack(bd, drumpat1, claps1).color("purple") //hihat, no hit
const drums4 = stack(bd, drumpat2, claps2).color("purple") //hihat, no hit

const bassfx = register('bassfx', (pat) => pat
  .s("gm_synth_strings_1")
  .gain(.8).sustain(.7)
  .color("green")
)

const bass1 = note("<f2 ab2 c bb2>".add(-12)).bassfx().lpf(300)
const bass2 = note("<[c - c!] [c!! ~] [c! ~ c] [c ~ c ~][eb - eb!] [eb!! ~] [- eb! - ] [eb - eb!]>*4".add(-12)).bassfx().lpf(800) 
const bass3 = note(`<[c - c!] [c!! ~] [c! ~ c] [c ~ c ~][eb - eb!] [eb!! ~] [- eb! - ] [eb - eb!]
                   [ab2 - ab2!] [ab2!! ~] [ab2! ~ ab2] [ab2 ~ ab2 ~][ab2 - ab2!] [ab2!! ~] [ab2! ~ ab2] [ab2 ~ ab2 ~]>*4`.add(-12))
  .bassfx().lpf(600).lfo() 

const synthchoir = note("<eb@3 f [f,c]@3 eb [eb,g]@3 bb [bb,eb]@3 f [c,f]@3 eb [bb2,eb]@3 ab2 [g2,eb]@4 c@2 d@2>*4"
  .superimpose(add(12))).s("gm_synth_strings_1")
  .gain("[.85 1]*4").lpf(1200).sustain(.5).release(.5).pan(0.3).color("cyan")

const synthpulse = n("<7 7 6 6> 0 2 0").scale("C5:minor").fast(2).sound("gm_pad_poly")
  .gain(.6).sustain(.5).delay(.65).pan(-0.3).color("cyan")._pianoroll()
const chordfx = register('chordfx', (pat) => pat
  .s("gm_pad_halo, gm_fx_echoes")
  .room(.9).pan("<.25 .75>").delay(".5:.2:.5").adsr("0:.5:.05:.2").gain(.3)
  .color("yellow")
)

const chords1 = stack(chord("<[Cm] [Eb]>").voicing().chordfx())
const chords2 = stack(chord("<[Cm] [Ebm] [Ab] [Ab]>").voicing().chordfx())
const chords3 = stack(chord("<[Fm] [Ab] [Cm] [Eb] [Fm] [Ab] [Cm] [B]>").voicing().chordfx())
const chordhit = stack(chord("[Fm Ab Cm Eb Fm Ab Cm B]/8")
  .room(.55).delay(.45).sustain(.9)
  .voicing().s("gm_string_ensemble_1, gm_string_ensemble_2").struct("x x x x").gain("0 0.10 0.08 0.07"))
  .color("yellow")

const leadg = ("[[-! eb c4 - eb d4@2 -! eb c4 - eb bb@2]*2  [-! c:bb ab3 - bb2 g3@2 -! eb:d c4 - d bb@2]*2 ]/8").as("n:penv")
  .scale("c4:minor").s("gm_electric_guitar_jazz")
  .decay(1.5).delay(.3).sustain(.3).release(.2)
  .color("blue") 

const leadvfx = register('leadvfx', (pat) => pat
  .s("fmpiano, gm_koto").gain(.4).delay(.1)
  .color("green")
)                     

//verse
const leadv1 = stack(note(`<[~ g ~ g] [ab ~ g ~] [~ gb ~ gb] [ab ~ gb ~]
                          [~ eb ~ eb] [[f g] eb ~] [eb eb eb] [[f g] eb ~]>*2`).leadvfx())

//all I ever wanted
const leadv2 = stack(note(`<[~@4][12*4][13 ~@3][~@2 12@2][~@4][9*4][10 ~@3][~@2 9 ~]>*4`).scale("<C:minor>").leadvfx())
const leadv3 = stack(note(`<[11@4][~@4][~! 9@2][~@2 12@2][~@2 11@2][~@12][~@4][~@4]>*4`).scale("<C:minor>").leadvfx())
const leadv4 = stack(note(`<[11@4][~@2 11@2][12@3 11][~! 10@2][9@4][~@4][~@4][~@4]>*4`).scale("<C:minor>").leadvfx())

const intro1 = stack(
  arrange([4, drums1], [4, drums2]),
  arrange([8, bass1]),
  arrange([8, synthchoir]),
  arrange([8, synthpulse])
)

const intro2 = stack(
  arrange([8, drums3]),
  arrange([8, bass2]),
  arrange([8, leadg]),
  arrange([8, chords1])
)

const verse = stack(
  arrange([8, drums3]),
  arrange([8, leadv1]),
  arrange([8, chords2]),
  arrange([8, bass3])
)

const chorus = stack(
  arrange([8, drums4]),
  arrange([2, leadv2], [2, leadv3], [2, leadv2], [2, leadv4]),
  arrange([8, chords3]),
  arrange([8, chordhit])
)

// chorus

// full song
stack(arrange([8, intro1], [8, intro2], [8, verse], [8, chorus]))._pianoroll().spectrum()