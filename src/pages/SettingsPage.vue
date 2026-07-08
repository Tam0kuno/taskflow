<script setup lang="ts">
import { useTasksStore } from '../stores/tasks.store'

const tasksStore = useTasksStore()
</script>

<template>
  <main class="page">
    <section class="hero small">
      <p class="eyebrow">Settings</p>
      <h1>Project settings.</h1>
      <p>
        Manage local application data.
      </p>
    </section>

    <section class="settings-card">
      <div>
        <h2>Clear all tasks</h2>
        <p>This action removes all saved tasks from localStorage.</p>
      </div>

      <button class="danger-button" @click="tasksStore.clearTasks">
        Clear tasks
      </button>
    </section>
  </main>
</template>