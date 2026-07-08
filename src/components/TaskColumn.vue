<script setup lang="ts">
import { computed } from 'vue'
import TaskCard from './TaskCard.vue'
import type { TaskStatus } from '../types/task'
import { useTasksStore } from '../stores/tasks.store'

const props = defineProps<{
  title: string
  status: TaskStatus
}>()

const tasksStore = useTasksStore()

const columnTasks = computed(() =>
    tasksStore.filteredTasks.filter(task => task.status === props.status)
)
</script>

<template>
  <div class="column">
    <div class="column-header">
      <h2>{{ title }}</h2>
      <span>{{ columnTasks.length }}</span>
    </div>

    <div class="task-list">
      <TaskCard
          v-for="task in columnTasks"
          :key="task.id"
          :task="task"
      />

      <div v-if="columnTasks.length === 0" class="empty-state">
        <span>＋</span>
        <strong>Nothing here yet</strong>
        <p>Tasks will appear in this column when their status changes.</p>
      </div>
    </div>
  </div>
</template>