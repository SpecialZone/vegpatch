<script setup>
const navlinks = [
  {
    text: 'About',
    route: '/',
  },
  {
    text: 'Videos',
    route: '/videos',
    children: [
      { text: 'Music', route: '/videos/music' },
      { text: 'Interpretive Dance', route: '/videos/dance' },
      { text: 'Other Videos', route: '/videos/other' },
    ],
  },
  {
    text: 'Writings',
    route: '',
    children: [
      { text: 'Stories', route: '/writings/stories' },
      { text: 'Poems', route: '/writings/poems' },
      { text: 'Quotations', route: '/writings/quotations' },
      // { text: 'Blog', route: '' },
    ],
  },
  { text: 'Music', route: '/music' },
  // {
  //   text: 'Images',
  //   route: '',
  //   children: [
  //     { text: 'Emotion Colour Wheel', route: '' },
  //     { text: 'Trinitarian Pantheism!', route: '' },
  //     { text: 'Paintings', route: '' },
  //     { text: 'Albania Photos', route: '' },
  //     { text: 'Peru Photos', route: '' },
  //     { text: 'Bricks and Stones', route: '' },
  //     { text: 'Pilgrimage Photos', route: '' },
  //     { text: 'Flowers', route: '' },
  //     { text: 'Wildlife', route: '' },
  //     { text: 'Fence Post Friends', route: '' },
  //     { text: 'Creativism', route: '' },
  //     { text: 'Other Photos', route: '' },
  //     { text: 'Pics with Words', route: '' },
  //   ],
  // },
  // {
  //   text: 'Monasticism',
  //   route: '',
  //   children: [{ text: 'The Book of Caed', route: '' }],
  // },
  // { text: 'Actual Veg.', route: '' },
  // { text: 'Others Veg.', route: '/othersveg' },
  // {
  //   text: 'More...',
  //   route: '',
  //   children: [
  //     { text: 'Contact', route: '/more/contact' },
  //     { text: 'Gargoyles in the Rafters', route: '/more/gargoyles' },
  //   ],
  // },
]
</script>

<template>
  <div id="nav">
    <div class="navlink dropdown" v-for="link in navlinks" :key="link.text">
      <RouterLink :to="link.route" class="box-link">{{ link.text }}</RouterLink>
      <div class="dropdown-content" v-if="link.children">
        <div class="sublink" v-for="sublink in link.children" :key="sublink.text">
          <RouterLink :to="sublink.route" class="box-link">{{ sublink.text }}</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
