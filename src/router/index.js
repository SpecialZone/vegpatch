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
import WritingsStories from '@/views/Writings/WritingsStories.vue'
import Story1 from '@/views/Writings/Stories/Story1.vue'
import Story2 from '@/views/Writings/Stories/Story2.vue'
import Story3 from '@/views/Writings/Stories/Story3.vue'
import Story4 from '@/views/Writings/Stories/Story4.vue'
import Story5 from '@/views/Writings/Stories/Story5.vue'
import Story6 from '@/views/Writings/Stories/Story6.vue'
import Story7 from '@/views/Writings/Stories/Story7.vue'
import Story8 from '@/views/Writings/Stories/Story8.vue'
import Story9 from '@/views/Writings/Stories/Story9.vue'
import WritingsPoems from '@/views/Writings/WritingsPoems.vue'
import WritingsQuotations from '@/views/Writings/WritingsQuotations.vue'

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
    ,
    {
      path: '/writings/stories',
      name: 'writingsstories',
      component: WritingsStories,
    },
    {
      path: '/writings/stories/story1',
      name: 'story1',
      component: Story1,
    },
    {
      path: '/writings/stories/story2',
      name: 'story2',
      component: Story2,
    },
    {
      path: '/writings/stories/story3',
      name: 'story3',
      component: Story3,
    },
    {
      path: '/writings/stories/story4',
      name: 'story4',
      component: Story4,
    },
    {
      path: '/writings/stories/story5',
      name: 'story5',
      component: Story5,
    },
    {
      path: '/writings/stories/story6',
      name: 'story6',
      component: Story6,
    },
    {
      path: '/writings/stories/story7',
      name: 'story7',
      component: Story7,
    },
    {
      path: '/writings/stories/story8',
      name: 'story8',
      component: Story8,
    },
    {
      path: '/writings/stories/story9',
      name: 'story9',
      component: Story9,
    },
    {
      path: '/writings/poems',
      name: 'poems',
      component: WritingsPoems,
    },
    {
      path: '/writings/quotations',
      name: 'quotations',
      component: WritingsQuotations,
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
