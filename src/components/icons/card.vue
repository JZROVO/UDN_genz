<script setup lang="ts">
import {ref, onMounted, onBeforeUnmount , nextTick,watch,computed } from 'vue'
import { Navigation } from 'swiper/modules'
import "./card.css"
import { Swiper, SwiperSlide } from 'swiper/vue';

import 'swiper/css';
import 'swiper/css/navigation';

const modules = [Navigation];
const baseUrl = "https://vip.udn.com/newmedia/2025/genz_workplace_quiz/img/";
const props = defineProps({
  device:String,
  feature:String
})


const windowWidth = ref(window.innerWidth);
const updateWidth = () => { windowWidth.value = window.innerWidth; };


const cardData = [
  {
    image: baseUrl+"PC/genz_workplace_quiz_pic08_01_cat_pcpad.png",           // 卡的圖片
    imagephone: baseUrl+"MOB/genz_workplace_quiz_pic08_01_cat_mob.png",
    name: "貓",                       // 卡的名稱
    hashtag: "#自由靈魂",                     // 單一 hashtag
    description: "重視工作與生活邊界，能在自由環境下展現高效率。",
    sort:[5,4,2,9]
  },
  {
    image: baseUrl+"PC/genz_workplace_quiz_pic08_02_pangolin_pcpad.png",
    imagephone:baseUrl+"MOB/genz_workplace_quiz_pic08_02_pangolin_mob.png",
    name: "穿山甲",
    hashtag: "#防禦達人",
    description: "重視職場保護機制與信任感，懂得用溝通維護界線。",
    sort:[3,7,8,12]
  },
   {
    image:  baseUrl+"PC/genz_workplace_quiz_pic08_03_chameleon_pcpad.png",
    imagephone:baseUrl+"MOB/genz_workplace_quiz_pic08_03_chameleon_mob.png",
    name: "變色龍",
    hashtag: "#環境適應王",
    description: "喜歡彈性規畫時間與工作方式，能適應多任務環境",
    sort:[4,10,9,5]
  },
   {
    image:  baseUrl+"PC/genz_workplace_quiz_pic08_04_owl_pcpad.png",
    imagephone:baseUrl+"MOB/genz_workplace_quiz_pic08_04_owl_mob.png",
    name: "貓頭鷹",
    hashtag: "#知識探索者",
    description: "重視學習與專業，工作帶來成就意義，追求知識深度。",
    sort:[1,10,13,7]
  },
   {
    image:  baseUrl+"PC/genz_workplace_quiz_pic08_05_elephant_pcpad.png",
    imagephone:baseUrl+"MOB/genz_workplace_quiz_pic08_05_elephant_mob.png",
    name: "大象",
    hashtag: "#長期規畫派",
    description: "重視穩定的職涯規畫，偏好長期耕耘，忠誠度高。",
    sort:[6,9,3,10]
  }, 
  {
    image:  baseUrl+"PC/genz_workplace_quiz_pic08_06_fox_pcpad.png",
    imagephone:baseUrl+"MOB/genz_workplace_quiz_pic08_06_fox_mob.png",
    name: "狐狸",
    hashtag: "#危機處理高手",
    description: "兼具自主性與工作彈性，突發狀況能靈活應對。",
    sort:[8,5,2,7]
  },
  {
    image:  baseUrl+"PC/genz_workplace_quiz_pic08_07_turtle_pcpad.png",
    imagephone:baseUrl+"MOB/genz_workplace_quiz_pic08_07_turtle_mob.png",
    name: "烏龜",
    hashtag: "#長跑型選手",
    description: "重視制度支持與安全感，傾向在穩定環境中累積成果。",
    sort:[8,2,6,4]
  },
  {
    image:  baseUrl+"PC/genz_workplace_quiz_pic08_08_eagle_pcpad.png",
    imagephone:baseUrl+"MOB/genz_workplace_quiz_pic08_08_eagle_mob.png",
    name: "老鷹",
    hashtag: "#挑戰飛行家",
    description: "追求高度自主，同時重視職涯成長，熱衷挑戰。",
    sort:[8,1,13,2]
  },
  {
    image:  baseUrl+"PC/genz_workplace_quiz_pic08_09_bear_pcpad.png",
    imagephone:baseUrl+"MOB/genz_workplace_quiz_pic08_09_bear_mob.png",
    name: "熊",
    hashtag: "#團隊定心丸",
    description: "重視穩定與成長，穩健上進，是團隊中值得信賴的夥伴。",
    sort:[6,5,1,3]
  },
  {
    image:  baseUrl+"PC/genz_workplace_quiz_pic08_10_octopus_pcpad.png",
    imagephone:baseUrl+"MOB/genz_workplace_quiz_pic08_10_octopus_mob.png",
    name: "章魚",
    hashtag: "#多工處理能手",
    description: "善於彈性調整，懂得自我保護，能在多任務中保持平衡。",
    sort:[4,3,5,11]
  },
  {
    image:  baseUrl+"PC/genz_workplace_quiz_pic08_11_lion_pcpad.png",
    imagephone:baseUrl+"MOB/genz_workplace_quiz_pic08_11_lion_mob.png",
    name: "獅子",
    hashtag: "#全能型人才",
    description: "兼具多重優勢，靈活整合不同特質，是團隊的領導人物。",
    sort:[12,9,1,10]
  },
  {
    image:  baseUrl+"PC/genz_workplace_quiz_pic08_12_dolphin_pcpad.png",
    imagephone:baseUrl+"MOB/genz_workplace_quiz_pic08_12_dolphin_mob.png",
    name: "海豚",
    hashtag: "#協作高手",
    description: "能適應環境，自主且善團隊協作，具靈活職場心態。",
    sort:[11,6,2,5]
  },
  {
    image:  baseUrl+"PC/genz_workplace_quiz_pic08_13_sloth_pcpad.png",
    imagephone:baseUrl+"MOB/genz_workplace_quiz_pic08_13_sloth_mob.png",
    name: "樹懶",
    hashtag: "#慢熱潛力股",
    description: "按自己步調前行，不追求快速變化，但具備成長潛力。",
    sort:[3,7,8,4]
  }
]


// 實作變換順序
const showdata = ref([])

function sorting(cardData, feature) {  
  let newdata = []

  for (let i = 0; i < cardData.length; i++) {
    // 找到符合 feature（動物名稱）的那張卡
    if (feature === cardData[i].name) {  
      const sortrate = cardData[i].sort;

      // 這裡先記錄下被指定要排前面的 index（記得要減 1）
      const sortIndexes = sortrate.map(index => index - 1);

      // 根據排序 index 取出對應卡片，放進前面
      for (let j = 0; j < sortrate.length; j++) {
        newdata.push(cardData[sortrate[j] - 1]);
      }

      // 找出剩下沒被指定的卡
      const remaining = cardData.filter((_, index) => !sortIndexes.includes(index));

      // 把剩下的卡打亂順序（Fisher-Yates shuffle）
      for (let k = remaining.length - 1; k > 0; k--) {
        const randomIndex = Math.floor(Math.random() * (k + 1));
        [remaining[k], remaining[randomIndex]] = [remaining[randomIndex], remaining[k]];
      }

      // 組合回完整的新陣列
      newdata = [...newdata, ...remaining];
    }
  }
  return newdata;
}










//操作裝置顯示數量
function getSlidesPerView() {
  if (props.device=='pc') return 4 // PC
  else if (props.device=='pad' ){
  return 2    
  }
  else{
    return 1
  }
}







//swiper控制
const swiperRef = ref(null)
const isBeginning = ref(true)
const isEnd = ref(false)

const updateButtonState = (swiper) => {
  isBeginning.value = swiper.isBeginning
  isEnd.value = swiper.isEnd
}

const onSwiperInit = (swiper) => {
  // 先確保 navigation 初始化完成
  swiper.navigation.init()
  swiper.navigation.update()

  // 手動延遲一點再更新狀態（確保 Swiper 真正完成渲染）
  setTimeout(() => {
    updateButtonState(swiper)
  }, 100)
}

const onSlideChange = (swiper) => {
  updateButtonState(swiper)
}




/*
onMounted(async () => {
  await nextTick()
  const swiper = swiperRef.value?.swiper
  if (swiper) {
    swiper.params.navigation.prevEl = '.swiper-button-prev'
    swiper.params.navigation.nextEl = '.swiper-button-next'
    swiper.navigation.init()
    swiper.navigation.update()
  }
})
*/

watch(() => props.device, () => {
  windowWidth.value = window.innerWidth;
})


onMounted(() => {
  window.addEventListener('resize', updateWidth)
  showdata.value = sorting(cardData,props.feature)
  
})


onBeforeUnmount(() => {
  window.removeEventListener('resize', updateWidth)
})


</script>




<template>
  <section class ="readmore">
    <div class="topicread">看看其他隊友</div>
      <div class="swiper-container-wrap">
        <div class="custom-button-prev"  :class="{ 'hidden': isBeginning }">
          <button class="swiper-button-prev" ></button>
        </div>
        <div class="custom-button-next"    :class="{ 'hidden': isEnd }">
          <button class="swiper-button-next" ></button>
        </div>
        <Swiper v-if="cardData && cardData.length > 0"
            :modules="modules"
            :space-between="0"
            :loop="false"
            :slides-per-view="getSlidesPerView()"
            ref="swiperRef"
            class="swiper"
            :navigation="{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev'
            } as any"
            @swiper="onSwiperInit"
            @slideChange="onSlideChange"
        >
            <SwiperSlide v-for="(item, index) in showdata" :key="index"  class="swiper-slide" >
                <div class="card">
                    <div class="cardimgrow">
                        <img :src="props.device==='mob'? item.imagephone : item.image" :alt="item.name" class="cardimg" />
                    </div>
                    <div class="photoward">{{ item.name }}</div>
                    <div class="hashtag">{{ item.hashtag }}</div>
                    <div class="description">{{ item.description }}</div>                   
                  
                </div>
                
                
            </SwiperSlide>    
          
           
           
            
        </Swiper>
      </div> 
        
  </section>  








  





</template>








<style>
.swiper-button-prev {
  background: url('https://vip.udn.com/newmedia/2025/genz_workplace_quiz/img/click_left_logo.png') no-repeat center;
  background-size: contain;
  width: 70px;
  height: 70px;
  left: 25px;
  
}

.swiper-button-next {
  background: url('https://vip.udn.com/newmedia/2025/genz_workplace_quiz/img/click_right_logo.png') no-repeat center;
  background-size: contain;
  width: 70px;
  height: 70px;
  right: 25px;
  

}


@media(max-width:1279px){
  .swiper-button-next {
    width: 50px;
    height: 50px;
    top:200px
    
  }

   .swiper-button-prev {
    width: 50px;
    height: 50px;
    top:200px
  }

}





/* 移除 Swiper 的預設箭頭內容 */
.swiper-button-prev::after,
.swiper-button-next::after {
  content: "";
}

</style>