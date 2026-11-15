<script setup></script>

<template>
  <div class="page-menu">
    <h1>Stories</h1>
    <RouterLink to="/writings/stories/story1">The Symphony of Life</RouterLink>
    <RouterLink to="/writings/stories/story2">The Well of Grace</RouterLink>
    <RouterLink to="/writings/stories/story3">Christmas Sketch</RouterLink>
    <RouterLink to="/writings/stories/story4">The 1%</RouterLink>
    <RouterLink to="/writings/stories/story5">God was Dead</RouterLink>
    <RouterLink to="/writings/stories/story6">The Madmen</RouterLink>
    <RouterLink to="/writings/stories/story7">The Good Atheist</RouterLink>
    <RouterLink to="/writings/stories/story8">M-Theory</RouterLink>
    <RouterLink to="/writings/stories/story9">The Ideas Phase</RouterLink>
  </div>
</template>

<style>
.page-menu a {
  display: block;
  text-decoration: underline;
  padding-left: 10px;
  cursor: pointer;
  margin-bottom: 5px;
}
.page-menu a:hover {
  color: rgb(22, 22, 22);
}
</style>
