<script setup lang="ts">
import { ref } from 'vue'
import { useTasksStore } from '../stores/tasks.store'
import type { TaskPriority, TaskStatus } from '../types/task'

const emit = defineEmits<{
  close: []
}>()

const tasksStore = useTasksStore()

const title = ref('')
const description = ref('')
const status = ref<TaskStatus>('backlog')
const priority = ref<TaskPriority>('medium')
const deadline = ref('')

function submitTask() {
  if (!title.value.trim()) return

  tasksStore.createTask({
    title: title.value.trim(),
    description: description.value.trim(),
    status: status.value,
    priority: priority.value,
    deadline: deadline.value || null
  })

  emit('close')
}
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')">
    <section class="modal">
      <div class="modal-header">
        <div>
          <p class="eyebrow">New task</p>
          <h2>Create task</h2>
        </div>

        <button class="icon-button" @click="emit('close')">
          ×
        </button>
      </div>

      <form class="modal-form" @submit.prevent="submitTask">
        <label>
          Title
          <input
              v-model="title"
              type="text"
              placeholder="Design landing page"
              autofocus
          />
        </label>

        <label>
          Description
          <textarea
              v-model="description"
              placeholder="Add a short task description"
          />
        </label>

        <div class="form-grid">
          <label>
            Status
            <select v-model="status">
              <option value="backlog">Backlog</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </label>

          <label>
            Priority
            <select v-model="priority">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>

        <label>
          Deadline
          <input
              v-model="deadline"
              type="date"
          />
        </label>

        <div class="modal-actions">
          <button type="button" class="secondary-button" @click="emit('close')">
            Cancel
          </button>

          <button type="submit" class="primary-button">
            Create task
          </button>
        </div>
      </form>
    </section>
  </div>
</template>