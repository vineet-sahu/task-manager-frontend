<template>
    <div>
        <h1>Login Page</h1>
        <form @submit.prevent="handleSubmit">
            <div>
                <label for="email">Email:</label>
                <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    v-model="email" 
                    ref="emailInput"
                    @input="clearServerError"
                />
                <p v-if="errors.email">{{ errors.email }}</p>
            </div>
            <div>
                <label for="password">Password:</label>
                <input 
                    type="password" 
                    id="password" 
                    name="password" 
                    required 
                    v-model="password"
                    @input="clearServerError"
                />
                <p v-if="errors.password">{{ errors.password }}</p>
            </div>

            <p v-if="serverError" class="server-error">{{ serverError }}</p>
            <button type="submit">Login</button>
        </form>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();

const emailInput = ref<HTMLInputElement | null>(null);
const email = ref('');
const password = ref('');
const errors = reactive({
    email: '',
    password: ''
});
const serverError = ref('');

const clearServerError = () => {
    if (serverError.value) {
        serverError.value = '';
    }
};

const validateForm = () => {
    errors.email = '';
    errors.password = '';
    
    if (!email.value.trim()) {
        errors.email = 'Email is required.';
        return false;
    }
    
    if (!password.value.trim()) {
        errors.password = 'Password is required.';
        return false;
    }
    
    return true;
};




const handleSubmit = async () => {
    if (!validateForm()) return;
    
    serverError.value = '';
    
    try {
        await authStore.signin({
            email: email.value,
            password: password.value
        });
        
        console.log('Login Success');
    } catch (error) {
        console.error('Error:', error);
        serverError.value = error instanceof Error ? error.message : 'Login failed. Please try again.';
        password.value = '';
        emailInput.value?.focus();
    }
};
</script>

<style scoped>
p {
    color: #dc2626;
    font-size: 0.875rem;
    margin-top: 0.25rem;
}

.server-error {
    margin-top: 1rem;
}
</style>