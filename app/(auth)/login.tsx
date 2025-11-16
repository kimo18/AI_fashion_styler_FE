import api from "@/services/api";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useAuth } from "../_ctx";

export default function Login() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      // OAuth2 requires form data with "username" field
      const formData = new URLSearchParams();
      formData.append('username', email);  // Use email as username
      formData.append('password', password);
      
      console.log("Attempting login with:", email);
      
      const res = await api.post("/auth/jwt/login", formData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });
      
      if (res.status === 200 && res.data?.access_token) {
        console.log("Access token received:", res.data.access_token);
        await signIn(res.data.access_token, email);
      } else {
        setError("Invalid credentials");
      }
    } catch (err: any) {
      console.log("Full error:", err);
      console.log("Error response:", err.response);
      
      // Parse error properly
      let errorMessage = "Login failed";
      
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
            Welcome Back
          </Text>
          <Text className="text-base text-brown-light">
            Sign in to continue
          </Text>
        </View>

        <View className="mb-5">
          <Text className="text-base text-brown-light font-medium mb-2">
            Email
          </Text>
          <TextInput
            className="bg-beige-light rounded-2xl px-5 py-4 text-base text-brown border border-beige-dark"
            placeholder="e.g. elite@example.com"
            placeholderTextColor="#BAA06A"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View className="mb-3">
          <Text className="text-base text-brown-light font-medium mb-2">
            Password
          </Text>
          <TextInput
            className="bg-beige-light rounded-2xl px-5 py-4 text-base text-brown border border-beige-dark"
            placeholder="Your password"
            placeholderTextColor="#BAA06A"
            secureTextEntry
            autoCapitalize="none"
            autoComplete="password"
            value={password}
            onChangeText={setPassword}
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
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF8E7" />
          ) : (
            <Text className="text-beige-light text-lg font-semibold tracking-wide">
              Login
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => router.push("/(auth)/register")} 
          className="items-center mt-8"
        >
          <Text className="text-brown-light text-base">
            Don't have an account?{" "}
            <Text className="text-gold font-bold">Register</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
