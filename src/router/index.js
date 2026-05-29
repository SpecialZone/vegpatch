import { createRouter, createWebHistory } from 'vue-router'
import About from '../views/About/About.vue'
import Videos from '../views/Videos/Videos.vue'
import VideosOther from '../views/Videos/VideosOther.vue'
import VideosDance from '../views/Videos/VideosDance.vue'
import VideosMusic from '../views/Videos/VideosMusic.vue'
import Music from '../views/Music/Music.vue'
import MoreContact from '../views/More/Contact.vue'
import MoreGargoyles from '../views/More/Gargoyles.vue'
import OthersVeg from '../views/OthersVeg/OthersVeg.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'about',
      component: About,
    },
    {
      path: '/videos',
      name: 'videos',
      component: Videos,
    },
    {
      path: '/videos/other',
      name: 'videosother',
      component: VideosOther,
    },
    {
      path: '/videos/dance',
      name: 'videosdance',
      component: VideosDance,
    },
    {
      path: '/videos/music',
      name: 'videosmusic',
      component: VideosMusic,
    },
    {
      path: '/music',
      name: 'music',
      component: Music,
    },
    {
      path: '/more/contact',
      name: 'contact',
      component: MoreContact,
    },
    {
      path: '/more/gargoyles',
      name: 'gargoyles',
      component: MoreGargoyles,
    },
    {
      path: '/othersveg',
      name: 'othersveg',
      component: OthersVeg,
    },
  ],
})

export default router
