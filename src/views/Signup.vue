<template>
    <div>
        <h1>Signup Page</h1>
        <form>
        <div>
            <label for="username">Username:</label>
            <input type="text" id="username" name="username" required />
        </div>
        <div>
            <label for="email">Email:</label>
            <input type="email" id="email" name="email" required />
        </div>
        <div>
            <label for="password">Password:</label>
            <input type="password" id="password" name="password" required />
        </div>
        <div>
            <label for="password">Confirm Password:</label>
            <input type="password" id="confirm-password" name="confirm-password" required />
        </div>
        <button type="submit">Sign Up</button>
        </form>
    </div>
</template>
<script setup lang="ts">
</script>
<style scoped>
</style>