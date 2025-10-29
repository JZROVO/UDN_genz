<script setup lang="ts">
import { ref } from 'vue'
import './style.css';

interface Option {
  id: number;
  text: string;
  score: number;
}

interface Question {
  id: number;
  question: string;
  options: Option[];
  questionpic: string;
  questionpicmob: string;
  progressbar: string;
  progressbarpad: string;
  filter?: string;
  filterhover?:string;
  filtermob?: string;
  filtermobhover?:string;
  filterbgc?: string;
  bgc: string;
}

const props = defineProps<{
  questionData: Question;
}>()




const filterclick = ref(true);
function hidefilter() {
  filterclick.value = false; 
 
}



//回傳父組件

const emit = defineEmits<{
  (e: 'select', score: number): void
}>()


function selectAnswer(score: number) {
  // 每五題顯示遮罩
  filterclick.value = props.questionData.id % 5 === 0

  // 回傳分數給父組件
  emit('select', score)
}

//實作hover換圖
const isHover = ref(false)




</script>

<template>
 <div class="background" :style="{backgroundColor: questionData.bgc}">
  <div class="filter" v-if="filterclick" @click="hidefilter" :style="{backgroundColor: questionData.filterbgc}">
    <div class="filterpicarea" v-if="questionData.filter || questionData.filtermob" >
      <picture @mouseenter="isHover = true" @mouseleave="isHover = false">
        <source media="(max-width: 768px)" :srcset="questionData.filtermob" />
        <img :src="isHover ? questionData.filterhover : questionData.filter" alt="filterpic"  class="filterpic"/>
      </picture>
    </div>
  </div>
  <div class="progessbar">
    <picture>
      <source media="(max-width: 768px)" :srcset="questionData.progressbarpad" />
      <img :src="questionData.progressbar" alt="progessbar" />
    </picture>
  </div>  
  <div class ="question">
    <picture>
      <source media="(max-width: 768px)" :srcset="questionData.questionpicmob" />
      <img :src="questionData.questionpic" alt="question" class="questionpic" />
    </picture>
    <div class="questiontext">
      <div >{{questionData.question}}</div>
    </div>
  </div> 
  <div class="answers"> 
    <button 
      v-for="(option, index) in questionData.options" 
      :key="option.id" 
      class="answerbtn"
      :id="questionData.id + '-' + String.fromCharCode(97 + index)"
      @click="selectAnswer(option.score)"  
    >
      <div class="answertext">{{ option.text }}</div>
    </button>
    
    
  </div>

 </div>
</template>

<style scoped>
@import './style.css';


</style>