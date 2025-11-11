<template>
    <div>
        <h1>Login Page</h1>
        <form @submit.prevent="handleSubmit">
            <div>
                <label for="username">Username:</label>
                <input type="text" id="username" name="username" required v-model="username"/>
            </div>
            <div>
                <label for="email">Email:</label>
                <input type="email" id="email" name="email" required v-model="email"/>
            </div>
            <div>
                <label for="password">Password:</label>
                <input type="password" id="password" name="password" required v-model="password"/>
            </div>
            <button type="submit">Login</button>
        </form>
    </div>
</template>
<script setup lang="ts">
    import { ref } from 'vue';

    const username = ref('');
    const email = ref('');
    const password = ref('');

    const handleSubmit = () => {
        console.log('Username:', username.value);
        console.log('Email:', email.value);
        console.log('Password:', password.value);
    };
</script>
<style scoped>
</style>