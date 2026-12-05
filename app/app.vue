<template>
  <div class="perspective-[1000px]">
    <div
      :class="{ 'rotate-y-180': flipped }"
      class="wrapper relative transition-transform duration-600 transform-3d"
      @click="toggleCard"
    >
      <div
        class="front absolute inset-0 backface-hidden translate-z-px bg-contain"
      />
      <div class="absolute inset-0 rotate-y-180 transform-3d">
        <div class="absolute inset-0 backface-hidden" />
        <div class="back-bottom absolute inset-0 backface-hidden bg-contain" />
        <div
          :class="{ 'rotate-x-180': topFlipped }"
          class="absolute inset-0 origin-top transition-transform duration-600 transform-3d"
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
  <button command="show-modal" commandfor="my-dialog">Open dialog</button>

  <dialog
    ref="dialog"
    class="letter absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-contain outline-0 rounded-2xl"
  >
    <div class="top-row absolute flex inset-x-0">
      <div class="card-1 w-1/3">
        <Flipper>
          <template #front>
            <div class="card card-1-front size-full bg-contain bg-no-repeat" />
          </template>
          <template #back>
            <div class="card card-1-back size-full bg-contain bg-no-repeat p-6">
              Mich reizt die Kombination aus vielseitigen Aufgaben, einem
              eingespielten Team mit teilweise langjährigen Mitarbeitenden und
              der geteilten Führung. Von Aline habe ich gehört, dass die Führung
              durchaus fordernd, gleichzeitig aber auch fair ist. Das entspricht
              meinem Verständnis einer guten Zusammenarbeit und Führung.
            </div>
          </template>
        </Flipper>
      </div>
      <div class="card card-2 bg-amber-300 opacity-50 w-1/3" />
      <div class="card card-3 bg-amber-300 opacity-50 w-1/3" />
    </div>
    <div class="bottom-row absolute flex inset-x-0">
      <div class="card card-4 bg-amber-300 opacity-50 w-1/3" />
      <div class="card card-5 bg-amber-300 opacity-50 w-1/3" />
      <div class="card card-6 bg-amber-300 opacity-50 w-1/3" />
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
  height: 80vh;
  aspect-ratio: 1728 / 2472;
}
.card {
  font-size: 12px;
  line-height: 12px;
}
.card-1-front {
  background-image: url("~/assets/images/card-1-front.png");
}

.card-1-back {
  background-image: url("~/assets/images/card-1-back.png");
}
</style>
