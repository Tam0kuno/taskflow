<script setup lang="ts">
import { ref } from 'vue'
import TaskBoard from '../components/TaskBoard.vue'
import TaskFilters from '../components/TaskFilters.vue'
import TaskModal from '../components/TaskModal.vue'
import { useTasksStore } from '../stores/tasks.store'

const tasksStore = useTasksStore()
const isTaskModalOpen = ref(false)
</script>

<template>
  <main class="page">
    <section class="hero">
      <div>
        <p class="eyebrow">TaskFlow</p>
        <h1>Organize work with clarity.</h1>
        <p>
          Minimal task manager built with Vue 3 and TypeScript.
        </p>
      </div>

      <div class="hero-actions">
        <button class="primary-button" @click="isTaskModalOpen = true">
          + New Task
        </button>
      </div>
    </section>

    <section class="overview-stats">
      <article>
        <span>{{ tasksStore.totalTasks }}</span>
        <p>Total tasks</p>
      </article>

      <article>
        <span>{{ tasksStore.completedTasks }}</span>
        <p>Completed</p>
      </article>

      <article>
        <span>{{ tasksStore.highPriorityTasks }}</span>
        <p>High priority</p>
      </article>
    </section>

    <TaskFilters />
    <TaskBoard />

    <TaskModal
        v-if="isTaskModalOpen"
        @close="isTaskModalOpen = false"
    />
  </main>
</template>