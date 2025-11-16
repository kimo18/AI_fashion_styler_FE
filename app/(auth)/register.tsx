import api from "@/services/api";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Register() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister() {
    setError("");

    if (!email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/register", { email, password });
      if (res.status === 200 || res.status === 201) {
        router.replace("/(auth)/login");
      }
    } catch (err: any) {
      console.error("Registration error:", err);
      
      // Parse error properly
      let errorMessage = "Registration failed";
      
      if (err.response?.data?.detail) {
        // Check if detail is an array (FastAPI validation errors)
        if (Array.isArray(err.response.data.detail)) {
          // Format validation errors nicely
          errorMessage = err.response.data.detail
            .map((e: any) => e.msg || e.message)
            .join(", ");
        } else if (typeof err.response.data.detail === 'string') {
          // Detail is a simple string
          errorMessage = err.response.data.detail;
        } else {
          // Detail is an object - convert to string
          errorMessage = JSON.stringify(err.response.data.detail);
        }
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <View className="flex-1 justify-center bg-beige px-6">
        <View className="mb-10 items-center">
          <Text className="text-3xl font-semibold text-brown mb-2">
            Create Account
          </Text>
          <Text className="text-base text-brown-light">
            Sign up to get started
          </Text>
        </View>

        <View className="mb-5">
          <Text className="text-base text-brown-light font-medium mb-2">
            Email
          </Text>
          <TextInput
            className="bg-beige-light rounded-2xl px-5 py-4 text-base text-brown border border-beige-dark"
            placeholder="e.g. user@example.com"
            placeholderTextColor="#BAA06A"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View className="mb-5">
          <Text className="text-base text-brown-light font-medium mb-2">
            Password
          </Text>
          <TextInput
            className="bg-beige-light rounded-2xl px-5 py-4 text-base text-brown border border-beige-dark"
            placeholder="Create a password"
            placeholderTextColor="#BAA06A"
            secureTextEntry
            autoCapitalize="none"
            autoComplete="password-new"
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <View className="mb-3">
          <Text className="text-base text-brown-light font-medium mb-2">
            Confirm Password
          </Text>
          <TextInput
            className="bg-beige-light rounded-2xl px-5 py-4 text-base text-brown border border-beige-dark"
            placeholder="Re-enter password"
            placeholderTextColor="#BAA06A"
            secureTextEntry
            autoCapitalize="none"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
        </View>

        {error ? (
          <Text className="text-center text-error mb-4 text-sm">
            {error}
          </Text>
        ) : null}

        <TouchableOpacity
          className={`rounded-2xl py-5 items-center mt-4 shadow-md ${
            loading ? 'bg-gold opacity-60' : 'bg-gold'
          }`}
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF8E7" />
          ) : (
            <Text className="text-beige-light text-lg font-semibold tracking-wide">
              Create Account
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => router.push("/(auth)/login")} 
          className="items-center mt-8"
        >
          <Text className="text-brown-light text-base">
            Already have an account?{" "}
            <Text className="text-gold font-bold">Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
