<template>
  <div class="perspective-[1000px] cursor-pointer">
    <div
      :class="{ 'rotate-y-180': flipped }"
      class="wrapper relative transition-transform duration-600 transform-3d"
      @click="toggleCard"
    >
      <div
        class="front absolute inset-0 backface-hidden translate-z-px bg-contain"
        title="Klicken zum Umdrehen"
      />
      <div class="absolute inset-0 rotate-y-180 transform-3d">
        <div class="absolute inset-0 backface-hidden" />
        <div class="back-bottom absolute inset-0 backface-hidden bg-contain" />
        <div
          :class="{ 'rotate-x-180': topFlipped }"
          class="absolute inset-0 origin-top transition-transform duration-600 transform-3d"
          title="Klicken zum Öffnen"
          @click.stop="toggleTop()"
        >
          <div
            class="back-top absolute inset-0 backface-hidden bg-contain bg-no-repeat"
          />
          <div
            class="back-top-flipped absolute inset-0 backface-hidden rotate-x-180 bg-contain bg-no-repeat bg-bottom"
          />
        </div>
      </div>
    </div>
  </div>
  <dialog
    ref="dialog"
    class="letter absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-contain outline-0 rounded-2xl bg-no-repeat"
  >
    <div class="top-row absolute flex inset-x-0">
      <div class="card-1 w-1/3 cursor-pointer">
        <Flipper>
          <template #front>
            <div class="card card-1-front size-full bg-contain bg-no-repeat" />
          </template>
          <template #back>
            <div class="card card-1-back size-full bg-contain bg-no-repeat p-6">
              <div class="overflow-y-auto size-full hyphens-auto text-sm">
                Mich reizt die Kombination aus vielseitigen Aufgaben, einem
                eingespielten Team mit teilweise langjährigen Mitarbeitenden und
                der geteilten Führung. Von Aline habe ich gehört, dass die
                Führung durchaus fordernd, gleichzeitig aber auch fair ist. Das
                entspricht meinem Verständnis einer guten Zusammenarbeit und
                Führung.
              </div>
            </div>
          </template>
        </Flipper>
      </div>
      <div class="card card-2 w-1/3 cursor-pointer">
        <Flipper>
          <template #front>
            <div class="card card-2-front size-full bg-contain bg-no-repeat" />
          </template>
          <template #back>
            <div class="card card-2-back size-full bg-contain bg-no-repeat p-6">
              <div class="overflow-y-auto size-full hyphens-auto text-sm">
                Ich finde es spannend, dass die Stelle nicht nur die Möglichkeit
                bietet, mich fachlich weiterzuentwickeln, beispielsweise durch
                eine passende Weiterbildung, sondern auch Verantwortung zu
                übernehmen und allenfalls einen Service eigenständig zu
                betreuen.
              </div>
            </div>
          </template>
        </Flipper>
      </div>
      <div class="card card-3 w-1/3 cursor-pointer">
        <Flipper>
          <template #front>
            <div class="card card-3-front size-full bg-contain bg-no-repeat" />
          </template>
          <template #back>
            <div class="card card-3-back size-full bg-contain bg-no-repeat p-6">
              <div class="overflow-y-auto size-full hyphens-auto text-sm">
                Das Tätigkeitsgebiet ist eines, mit dem ich auch privat
                regelmässig in Berührung komme und dessen Angebote ich selbst
                nutze und schätze. Dadurch kann ich mich gut mit der Aufgabe
                identifizieren. Wie bereits in meinem Motivationsschreiben
                erwähnt, würde es mich zudem reizen, eigene Ideen und Inputs zur
                Weiterentwicklung einzubringen.
              </div>
            </div>
          </template>
        </Flipper>
      </div>
    </div>
    <div class="bottom-row absolute flex inset-x-0">
      <div class="card card-4 w-1/3 cursor-pointer">
        <Flipper>
          <template #front>
            <div class="card card-4-front size-full bg-contain bg-no-repeat" />
          </template>
          <template #back>
            <div class="card card-4-back size-full bg-contain bg-no-repeat p-6">
              <div class="overflow-y-auto size-full hyphens-auto text-sm">
                Ich bin von Natur aus ein eher kritischer Mensch und hinterfrage
                Dinge gerne. Dabei ist es mir wichtig, den eigentlichen
                Bedürfnissen auf den Grund zu gehen und nicht einfach
                Anforderungen ungeprüft an das Entwicklerteam weiterzugeben. Ich
                denke, genau diese Haltung ist für einen Business Analysten
                wichtig.
              </div>
            </div>
          </template>
        </Flipper>
      </div>
      <div class="card card-5 w-1/3 cursor-pointer">
        <Flipper>
          <template #front>
            <div class="card card-5-front size-full bg-contain bg-no-repeat" />
          </template>
          <template #back>
            <div class="card card-5-back size-full bg-contain bg-no-repeat p-6">
              <div class="overflow-y-auto size-full hyphens-auto text-sm">
                Durch meine bisherigen Tätigkeiten konnte ich sowohl in
                kleineren als auch in grösseren Unternehmen Erfahrungen sammeln.
                Ich kenne dadurch die Vorteile eines grossen Unternehmens, bin
                mir aber auch der Herausforderungen bewusst. Diese
                unterschiedlichen Perspektiven helfen mir, Zusammenhänge zu
                erkennen und Anforderungen pragmatisch einzuordnen.
              </div>
            </div>
          </template>
        </Flipper>
      </div>
      <div class="card card-6 w-1/3 cursor-pointer">
        <Flipper>
          <template #front>
            <div class="card card-6-front size-full bg-contain bg-no-repeat" />
          </template>
          <template #back>
            <div class="card card-6-back size-full bg-contain bg-no-repeat p-6">
              <div class="overflow-y-auto size-full hyphens-auto text-sm">
                Der Ansatz «Besser mehr machen, anstatt warten» spricht mich
                sehr an. Ich gehe Dinge gerne aktiv an, bringe Ideen ein und
                schätze eine offene Fehlerkultur, in der man aus Erfahrungen
                lernen und sich stetig verbessern kann.
              </div>
            </div>
          </template>
        </Flipper>
      </div>
    </div>
  </dialog>
</template>

<script setup>
const flipped = ref(false);
const topFlipped = ref(false);
const dialog = useTemplateRef("dialog");

function toggleCard() {
  flipped.value = !flipped.value;
  if (!flipped.value) topFlipped.value = false;
}

function toggleTop() {
  topFlipped.value = !topFlipped.value;
  if (topFlipped.value) {
    setTimeout(() => {
      dialog.value.showModal();
    }, 1000);
  }
}
</script>
<style>
.tester {
  aspect-ratio: 1;
  width: 30%;
}

.top-row,
.bottom-row {
  height: 19%;
  padding: 0 6%;
  gap: 2%;
}

.top-row {
  top: 39%;
}

.bottom-row {
  top: 67%;
}

.wrapper {
  width: 700px;
  height: 480px;
  margin-top: 100px;
}
.front {
  background-image: url("~/assets/images/env-front.png");
}
.back-top {
  background-image: url("~/assets/images/env-back-top.png");
}
.back-bottom {
  background-image: url("~/assets/images/env-back.png");
}
.back-top-flipped {
  background-image: url("~/assets/images/back-top-flipped.png");
}
.letter {
  background-image: url("~/assets/images/letter.png");
  background-size: cover;
  aspect-ratio: 1049 / 1500;
  height: min(80vh, calc(100vw * 1500 / 1049));
}
.card-1-front {
  background-image: url("~/assets/images/card-1-front.png");
}
.card-1-back {
  background-image: url("~/assets/images/card-1-back.png");
}
.card-2-front {
  background-image: url("~/assets/images/card-2-front.png");
}
.card-2-back {
  background-image: url("~/assets/images/card-2-back.png");
}
.card-3-front {
  background-image: url("~/assets/images/card-3-front.png");
}
.card-3-back {
  background-image: url("~/assets/images/card-3-back.png");
}
.card-4-front {
  background-image: url("~/assets/images/card-4-front.png");
}
.card-4-back {
  background-image: url("~/assets/images/card-4-back.png");
}
.card-5-front {
  background-image: url("~/assets/images/card-5-front.png");
}
.card-5-back {
  background-image: url("~/assets/images/card-5-back.png");
}
.card-6-front {
  background-image: url("~/assets/images/card-6-front.png");
}
.card-6-back {
  background-image: url("~/assets/images/card-6-back.png");
}
</style>
