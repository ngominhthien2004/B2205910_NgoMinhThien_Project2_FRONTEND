<!-- filepath: d:\HocTap\PTUngDungWeb\project2\frontend\src\views\Home.vue -->
<template>
  <div class="home">
    <div class="hero-section bg-primary text-white rounded p-5 mb-5">
      <div class="container text-center">
        <h1 class="display-4 mb-3">Welcome to Library Management System</h1>
        <p class="lead">Discover, borrow, and manage your favorite books with ease</p>
        <router-link to="/books" class="btn btn-light btn-lg">Browse Books</router-link>
      </div>
    </div>

    <div class="row">
      <div class="col-md-4 mb-4">
        <router-link to="/books" class="text-decoration-none text-dark">
          <div class="card h-100">
            <div class="card-body text-center">
              <i class="bi bi-search display-4 text-primary mb-3"></i>
              <h5 class="card-title">Browse Books</h5>
              <p class="card-text">Explore our extensive collection of books across various categories.</p>
            </div>
          </div>
        </router-link>
      </div>
      
      <div class="col-md-4 mb-4">
        <router-link to="/my-requests" class="text-decoration-none text-dark">
          <div class="card h-100">
            <div class="card-body text-center">
              <i class="bi bi-bookmark display-4 text-success mb-3"></i>
              <h5 class="card-title">Request Books</h5>
              <p class="card-text">Request to borrow books online and pick them up at the library.</p>
            </div>
          </div>
        </router-link>
      </div>
      
      <div class="col-md-4 mb-4">
        <router-link to="/history" class="text-decoration-none text-dark">
          <div class="card h-100">
            <div class="card-body text-center">
              <i class="bi bi-clock-history display-4 text-info mb-3"></i>
              <h5 class="card-title">Track History</h5>
              <p class="card-text">Keep track of your borrowing history and due dates.</p>
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>