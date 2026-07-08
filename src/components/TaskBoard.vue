<script setup lang="ts">
import TaskColumn from './TaskColumn.vue'
import type { TaskStatus } from '../types/task'

const columns: { title: string; status: TaskStatus }[] = [
  { title: 'Backlog', status: 'backlog' },
  { title: 'To Do', status: 'todo' },
  { title: 'In Progress', status: 'in-progress' },
  { title: 'Done', status: 'done' }
]
</script>

<template>
  <section class="board">
    <TaskColumn
        v-for="column in columns"
        :key="column.status"
        :title="column.title"
        :status="column.status"
    />
  </section>
</template>