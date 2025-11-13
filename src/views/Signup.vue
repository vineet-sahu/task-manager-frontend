<template>
    <div>
        <h1>Signup Page</h1>
        <form @submit.prevent="handleSubmit">
            <div>
                <label for="username">Username:</label>
                <input 
                    type="text" 
                    id="username" 
                    name="username" 
                    required 
                    v-model="username"
                    ref="usernameInput"
                    @input="clearServerError"
                />
                <p v-if="errors.username">{{ errors.username }}</p>
            </div>

            
            <div>
                <label for="email">Email:</label>
                <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    v-model="email"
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
            <div>
                <label for="confirm-password">Confirm Password:</label>
                <input 
                    type="password" 
                    id="confirm-password" 
                    name="confirm-password" 
                    required 
                    v-model="confirmPassword"
                    @input="clearServerError"
                />
                <p v-if="errors.confirmPassword">{{ errors.confirmPassword }}</p>
            </div>

            <p v-if="serverError" class="server-error">{{ serverError }}</p>
            <button type="submit">Sign Up</button>
        </form>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();

const usernameInput = ref<HTMLInputElement | null>(null);
const username = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const errors = reactive({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
});
const serverError = ref('');

const clearServerError = () => {
    if (serverError.value) {
        serverError.value = '';
    }
};

const validateForm = () => {
    errors.username = '';
    errors.email = '';
    errors.password = '';
    errors.confirmPassword = '';
    
    if (!username.value.trim()) {
        errors.username = 'Username is required';
        return false;
    }
    
    if (!email.value.trim()) {
        errors.email = 'Email is required';
        return false;
    }


    
    if (!password.value.trim()) {
        errors.password = 'Password is required';
        return false;
    }

    
    if (password.value.length < 6) {
        errors.password = 'Password must be at least 6 characters';
        return false;
    }
    
    if (password.value !== confirmPassword.value) {
        errors.confirmPassword = 'Passwords do not match';
        return false;
    }
    
    return true;
};

const handleSubmit = async () => {
    if (!validateForm()) return;
    
    serverError.value = '';
    
    try {
        await authStore.register({
            name: username.value,
            email: email.value,
            password: password.value
        });
        
        console.log('Signup Success');
    } catch (error) {
        console.log('Error Occuured:', error);
        serverError.value = error instanceof Error ? error.message : 'Signup failed. Please try again.';
        
        password.value = '';
        confirmPassword.value = '';
        usernameInput.value?.focus();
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