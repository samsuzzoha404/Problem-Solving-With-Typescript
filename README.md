# ✨ TypeScript নিয়ে দুটি গুরুত্বপূর্ণ ধারণা  
### Interface vs Type এবং `keyof` কীওয়ার্ড ব্যাখ্যা

TypeScript হচ্ছে JavaScript-এর উপর নির্মিত একটি টাইপ-সেফ প্রোগ্রামিং ভাষা। এটি কোডকে নিরাপদ, পূর্বানুমানযোগ্য, সহজে maintainable এবং bug-free করতে সাহায্য করে। এই ব্লগে আমরা দুটি গুরুত্বপূর্ণ ধারণা নিয়ে আলোচনা করবো:

1. **Interfaces এবং Types এর মধ্যে পার্থক্য**  
2. **`keyof` কীওয়ার্ডের ব্যবহার উদাহরণসহ**

---

## 🟦 ১. TypeScript-এ Interface এবং Type এর মধ্যে পার্থক্য

TypeScript-এ Object-এর structure বা type ডেফাইন করার জন্য আমরা দুইটি প্রধান টুল পাই:

- `interface`
- `type alias`

দুটোই শক্তিশালী, কিন্তু ব্যবহার ও আচরণে কিছু পার্থক্য রয়েছে।

---

## 🔹 Difference 1: Extension / Inheritance

### ✔ Interface  
Interface খুব সহজে অন্য interface কে `extends` করতে পারে।

```ts
interface User {
  name: string;
}

interface Admin extends User {
  role: string;
}
```

### ✔ Type
Type alias inheritance করে intersection (&) এর মাধ্যমে।

```ts
type User = {
  name: string;
};

type Admin = User & {
  role: string;
};
```

## 🔹 Difference 2: Declaration Merging (শুধু interface এ সম্ভব)
TypeScript একই নামের interface বারবার declare করলে তাদের merge করে দেয়।

```ts
interface User {
  name: string;
}

interface User {
  age: number;
}

const u: User = { name: "Rahim", age: 25 };
```

➡ Type alias কখনো merge হয় না।
একই নামে দুইবার type বানালে error দেখাবে।

## 🔹 Difference 3: Usage Flexibility
### ✔ Interface
Object structure ডিফাইন করতে বেশি ব্যবহৃত হয়।

### ✔ Type
Complex টাইপ যেমন union, tuple, function type ইত্যাদি তৈরি করতে type alias বেশি শক্তিশালী।

```ts
type Status = "success" | "error";
type Coordinates = [number, number];
type UserFunction = () => void;
```

## 🔹 Difference 4: Which One Should You Use?
🔸 Structure/Model ডিফাইন করতে → Interface ভালো অপশন

🔸 Complex types (union, tuple, utility) → Type alias বেশি উপযোগী

**সংক্ষেপে:**
- ✔ Interface = object modeling
- ✔ Type = flexible & powerful typing

---

## 🟦 ২. TypeScript-এ keyof কীওয়ার্ডের ব্যবহার
TypeScript-এর keyof একটি বিশেষ টাইপ-অপারেটর যা কোনো object type-এর keys গুলোকে union type হিসেবে ফিরিয়ে দেয়।

### 🔹 Simple Example
```ts
type User = {
  name: string;
  age: number;
  email: string;
};

type UserKeys = keyof User;
// "name" | "age" | "email"
```

এখানে keyof User থেকে আমরা key গুলোর union পাই।

### 🔹 Practical Example: Safe Property Access Function
keyof ব্যবহার করলে আমরা runtime property access-এর সময় ভুল key ব্যবহার করা থেকে রক্ষা পাই।

```ts
function getValue<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}

const user = { name: "Karim", age: 22 };

const v1 = getValue(user, "name");   // ✔ valid
// const v2 = getValue(user, "height"); // ❌ Error
```

এখানে TypeScript নিশ্চিত করছে যে "height" নামে কোনো key নেই, তাই ভুল কোড লেখা সম্ভব নয়।
