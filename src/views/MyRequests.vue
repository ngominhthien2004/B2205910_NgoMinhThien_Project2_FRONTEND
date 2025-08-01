<!-- filepath: d:\HocTap\PTUngDungWeb\project2\frontend\src\views\MyRequests.vue -->
<template>
  <div>
    <h2 class="mb-4">My Borrow Requests</h2>

    <div v-if="loading" class="text-center">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else-if="requests.length === 0" class="text-center mt-5">
      <i class="bi bi-inbox display-1 text-muted"></i>
      <h4 class="mt-3">No requests found</h4>
      <p class="text-muted">You haven't made any borrow requests yet</p>
      <router-link to="/books" class="btn btn-primary">Browse Books</router-link>
    </div>

    <div v-else class="table-responsive">
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Book</th>
            <th>Author</th>
            <th>Status</th>
            <th>Request Date</th>
            <th>Due Date</th>
            <th>Fine</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="request in requests" :key="request._id">
            <td>{{ request.book.title }}</td>
            <td>{{ request.book.author }}</td>
            <td>
              <span :class="getStatusClass(request.status)">
                {{ getStatusText(request.status) }}
              </span>
            </td>
            <td>{{ formatDate(request.requestDate) }}</td>
            <td>
              {{ request.dueDate ? formatDate(request.dueDate) : '-' }}
            </td>
            <td>
              <span v-if="request.fine > 0" class="text-danger">
                {{ formatCurrency(request.fine) }}
              </span>
              <span v-else>-</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { borrowAPI } from '../services/api'

export default {
  name: 'MyRequests',
  setup() {
    const requests = ref([])
    const loading = ref(false)

    const fetchRequests = async () => {
      try {
        loading.value = true
        const response = await borrowAPI.getMyRequests()
        requests.value = response.data
      } catch (err) {
        console.error('Failed to fetch requests:', err)
      } finally {
        loading.value = false
      }
    }

    const getStatusClass = (status) => {
      const classes = {
        pending: 'badge bg-warning',
        approved: 'badge bg-info',
        borrowed: 'badge bg-success',
        returned: 'badge bg-secondary'
      }
      return classes[status] || 'badge bg-secondary'
    }

    const getStatusText = (status) => {
      const texts = {
        pending: 'Pending Approval',
        approved: 'Approved (Ready for Pickup)',
        borrowed: 'Borrowed',
        returned: 'Returned'
      }
      return texts[status] || status
    }

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString()
    }

    const formatCurrency = (amount) => {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(amount)
    }

    onMounted(() => {
      fetchRequests()
    })

    return {
      requests,
      loading,
      getStatusClass,
      getStatusText,
      formatDate,
      formatCurrency
    }
  }
}
</script>