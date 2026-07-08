<script setup lang="ts">
import { useTasksStore } from '../stores/tasks.store'

const tasksStore = useTasksStore()
</script>

<template>
  <section class="filters">
    <input
        v-model="tasksStore.search"
        type="text"
        placeholder="Search tasks..."
    />

    <select v-model="tasksStore.statusFilter">
      <option value="all">All statuses</option>
      <option value="backlog">Backlog</option>
      <option value="todo">To Do</option>
      <option value="in-progress">In Progress</option>
      <option value="done">Done</option>
    </select>

    <select v-model="tasksStore.priorityFilter">
      <option value="all">All priorities</option>
      <option value="low">Low</option>
      <option value="medium">Medium</option>
      <option value="high">High</option>
    </select>
  </section>
</template>