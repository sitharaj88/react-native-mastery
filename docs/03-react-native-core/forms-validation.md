---
title: Forms & Validation
sidebar_label: Forms & Validation
sidebar_position: 6
description: Production-ready form handling with React Hook Form, Zod validation, and keyboard management in React Native
---

# Forms & Validation

<div className="module-info">
  <div className="module-info-item">
    <div className="label">Duration</div>
    <div className="value">4 Hours</div>
  </div>
  <div className="module-info-item">
    <div className="label">Level</div>
    <div className="value">Intermediate</div>
  </div>
  <div className="module-info-item">
    <div className="label">Prerequisites</div>
    <div className="value">Core Components, TypeScript</div>
  </div>
</div>

## React Hook Form Setup

```bash
npm install react-hook-form zod @hookform/resolvers
```

### Basic Form with Validation

```typescript
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain an uppercase letter')
    .regex(/[0-9]/, 'Must contain a number'),
});

type LoginForm = z.infer<typeof loginSchema>;

function LoginScreen() {
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginForm) => {
    await authService.login(data.email, data.password);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        <FormField
          control={control}
          name="email"
          label="Email Address"
          placeholder="you@company.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          error={errors.email?.message}
        />

        <FormField
          control={control}
          name="password"
          label="Password"
          placeholder="Enter password"
          secureTextEntry
          autoComplete="password"
          error={errors.password?.message}
        />

        <Button
          title={isSubmitting ? 'Signing in...' : 'Sign In'}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
```

### Reusable FormField Component

```typescript
import { Controller, Control, FieldValues, Path } from 'react-hook-form';

interface FormFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: TextInputProps['keyboardType'];
  autoCapitalize?: TextInputProps['autoCapitalize'];
  autoComplete?: TextInputProps['autoComplete'];
  multiline?: boolean;
}

function FormField<T extends FieldValues>({
  control, name, label, placeholder, error,
  secureTextEntry, keyboardType, autoCapitalize, autoComplete, multiline,
}: FormFieldProps<T>) {
  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>{label}</Text>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[styles.input, error && styles.inputError, multiline && styles.inputMultiline]}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder={placeholder}
            placeholderTextColor="#94A3B8"
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            autoComplete={autoComplete}
            multiline={multiline}
            accessibilityLabel={label}
            accessibilityHint={error}
          />
        )}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}
```

## Advanced Validation Schemas

### Registration Form Schema

```typescript
const registrationSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().regex(/^\+?[\d\s-()]{10,}$/, 'Invalid phone number'),
  password: z.string()
    .min(8, 'Minimum 8 characters')
    .regex(/[A-Z]/, 'Need uppercase')
    .regex(/[a-z]/, 'Need lowercase')
    .regex(/[0-9]/, 'Need number')
    .regex(/[^A-Za-z0-9]/, 'Need special character'),
  confirmPassword: z.string(),
  dateOfBirth: z.date().max(new Date(), 'Cannot be in the future'),
  agreeToTerms: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the terms' }),
  }),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});
```

### Dynamic Validation

```typescript
const profileSchema = z.discriminatedUnion('role', [
  z.object({
    role: z.literal('developer'),
    githubUrl: z.string().url('Invalid GitHub URL'),
    yearsOfExperience: z.number().min(0).max(50),
  }),
  z.object({
    role: z.literal('designer'),
    portfolioUrl: z.string().url('Invalid portfolio URL'),
    tools: z.array(z.string()).min(1, 'Select at least one tool'),
  }),
  z.object({
    role: z.literal('manager'),
    teamSize: z.number().min(1),
    department: z.string().min(1, 'Department is required'),
  }),
]);
```

## Multi-Step Forms

```typescript
const steps = ['Personal Info', 'Contact', 'Preferences'] as const;

function MultiStepForm() {
  const [step, setStep] = useState(0);
  const methods = useForm<FullFormData>({
    resolver: zodResolver(fullSchema),
    mode: 'onChange',
  });

  const fieldsPerStep: Record<number, (keyof FullFormData)[]> = {
    0: ['firstName', 'lastName', 'dateOfBirth'],
    1: ['email', 'phone', 'address'],
    2: ['notifications', 'theme', 'language'],
  };

  const handleNext = async () => {
    const valid = await methods.trigger(fieldsPerStep[step]);
    if (valid) setStep(prev => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => setStep(prev => Math.max(prev - 1, 0));

  return (
    <FormProvider {...methods}>
      {/* Progress indicator */}
      <StepIndicator steps={steps} currentStep={step} />

      {/* Step content */}
      {step === 0 && <PersonalInfoStep />}
      {step === 1 && <ContactStep />}
      {step === 2 && <PreferencesStep />}

      {/* Navigation */}
      <View style={styles.buttonRow}>
        {step > 0 && <Button title="Back" onPress={handleBack} variant="outline" />}
        {step < steps.length - 1 ? (
          <Button title="Next" onPress={handleNext} />
        ) : (
          <Button title="Submit" onPress={methods.handleSubmit(onSubmit)} />
        )}
      </View>
    </FormProvider>
  );
}
```

## Keyboard Management

### KeyboardAvoidingView

```typescript
import { KeyboardAvoidingView, Platform } from 'react-native';

function FormScreen() {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0} // Account for header
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Form fields */}
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
```

### Auto-Focus Next Field

```typescript
function useFieldRefs(count: number) {
  const refs = useRef<TextInput[]>([]);
  
  const setRef = (index: number) => (el: TextInput | null) => {
    if (el) refs.current[index] = el;
  };
  
  const focusNext = (index: number) => {
    refs.current[index + 1]?.focus();
  };

  return { setRef, focusNext };
}

// Usage
function CheckoutForm() {
  const { setRef, focusNext } = useFieldRefs(4);
  
  return (
    <>
      <TextInput
        ref={setRef(0)}
        returnKeyType="next"
        onSubmitEditing={() => focusNext(0)}
        placeholder="Card Number"
      />
      <TextInput
        ref={setRef(1)}
        returnKeyType="next"
        onSubmitEditing={() => focusNext(1)}
        placeholder="Expiry Date"
      />
      <TextInput
        ref={setRef(2)}
        returnKeyType="next"
        onSubmitEditing={() => focusNext(2)}
        placeholder="CVV"
      />
      <TextInput
        ref={setRef(3)}
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
        placeholder="Cardholder Name"
      />
    </>
  );
}
```

## Input Masking

```typescript
// Phone number mask: (123) 456-7890
function formatPhone(text: string): string {
  const cleaned = text.replace(/\D/g, '').slice(0, 10);
  const match = cleaned.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/);
  if (!match) return text;
  
  let formatted = '';
  if (match[1]) formatted = `(${match[1]}`;
  if (match[1]?.length === 3) formatted += ') ';
  if (match[2]) formatted += match[2];
  if (match[2]?.length === 3) formatted += '-';
  if (match[3]) formatted += match[3];
  return formatted;
}

// Credit card mask: 4242 4242 4242 4242
function formatCard(text: string): string {
  return text.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})/g, '$1 ').trim();
}

// Currency mask: $1,234.56
function formatCurrency(text: string): string {
  const num = parseFloat(text.replace(/[^0-9.]/g, ''));
  if (isNaN(num)) return '';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(num);
}
```

## Picker & Date Inputs

```typescript
import DateTimePicker from '@react-native-community/datetimepicker';

function DateField({ control, name, label, error }: DateFieldProps) {
  const [show, setShow] = useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => (
        <View>
          <Text style={styles.label}>{label}</Text>
          <Pressable onPress={() => setShow(true)} style={styles.input}>
            <Text style={value ? styles.inputText : styles.placeholder}>
              {value ? value.toLocaleDateString() : 'Select date'}
            </Text>
          </Pressable>
          {show && (
            <DateTimePicker
              value={value || new Date()}
              mode="date"
              onChange={(event, date) => {
                setShow(false);
                if (date) onChange(date);
              }}
            />
          )}
          {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
      )}
    />
  );
}
```

## Form State Persistence

```typescript
import { useMMKVObject } from 'react-native-mmkv';

function usePersistentForm<T extends FieldValues>(key: string, schema: z.ZodType<T>) {
  const [saved, setSaved] = useMMKVObject<Partial<T>>(key);
  
  const form = useForm<T>({
    resolver: zodResolver(schema),
    defaultValues: (saved ?? {}) as any,
  });

  // Auto-save on change (debounced)
  useEffect(() => {
    const sub = form.watch((values) => {
      setSaved(values as Partial<T>);
    });
    return () => sub.unsubscribe();
  }, [form.watch]);

  const clearSaved = () => setSaved(undefined);

  return { ...form, clearSaved };
}
```

## Next Steps

- [Debugging & DevTools](/docs/react-native-core/debugging-devtools) — debugging form issues efficiently
- [Accessibility](/docs/react-native-core/accessibility) — making forms accessible
