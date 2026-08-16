import React, { useState, useRef } from 'react';
import {
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  Alert,
  View,
} from 'react-native';
import { colors, spacing, typography } from '../../theme';
import { FormField } from '../../components/FormField';
import { PrimaryButton } from '../../components/PrimaryButton';

interface RegistrationValues {
  fullName: string;
  studentId: string;
  email: string;
  program: string;
  bio: string;
}

type RegistrationErrors = Partial<Record<keyof RegistrationValues, string>>;

export function RegistrationFormScreen() {
  const [values, setValues] = useState<RegistrationValues>({
    fullName: '',
    studentId: '',
    email: '',
    program: '',
    bio: '',
  });

  const [touched, setTouched] = useState<Partial<Record<keyof RegistrationValues, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const studentIdRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const programRef = useRef<TextInput>(null);
  const bioRef = useRef<TextInput>(null);

  const validate = (formValues: RegistrationValues): RegistrationErrors => {
    const errors: RegistrationErrors = {};

    if (!formValues.fullName.trim()) {
      errors.fullName = 'Vui lòng nhập đầy đủ họ và tên, không để trống.';
    }
    if (!/^SC-\d{4}-\d{4}$/.test(formValues.studentId.trim())) {
      errors.studentId = 'Mã sinh viên phải có định dạng SC-YYYY-NNNN (VD: SC-2026-0089).';
    }
    if (!/^\S+@\S+\.\S+$/.test(formValues.email.trim())) {
      errors.email = 'Vui lòng nhập địa chỉ email hợp lệ.';
    }
    if (!formValues.program.trim()) {
      errors.program = 'Vui lòng nhập chương trình/ngành đào tạo.';
    }
    if (formValues.bio.length > 240) {
      errors.bio = 'Tiểu sử không được vượt quá 240 ký tự.';
    }

    return errors;
  };

  const errors = validate(values);

  const updateField = (field: keyof RegistrationValues, text: string) => {
    setValues(prev => ({ ...prev, [field]: text }));
  };

  const handleBlur = (field: keyof RegistrationValues) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const showError = (field: keyof RegistrationValues) => {
    return submitted || touched[field] ? errors[field] : undefined;
  };

  const handleSubmit = () => {
    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      Alert.alert('Lỗi', 'Vui lòng kiểm tra lại các trường thông tin báo đỏ.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Thành công', 'Thông tin sinh viên đã được cập nhật!');
    }, 1200);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flexContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <Text style={styles.formTitle} accessibilityRole="header">
          HỒ SƠ SINH VIÊN SMARTCAMPUS
        </Text>

        <FormField
          label="Họ và tên"
          value={values.fullName}
          onChangeText={text => updateField('fullName', text)}
          onBlur={() => handleBlur('fullName')}
          error={showError('fullName')}
          inputProps={{
            placeholder: 'VD: Nguyễn Văn A',
            returnKeyType: 'next',
            autoComplete: 'name',
            onSubmitEditing: () => studentIdRef.current?.focus(),
          }}
        />

        <FormField
          label="Mã số sinh viên (MSSV)"
          value={values.studentId}
          inputRef={studentIdRef}
          onChangeText={text => updateField('studentId', text.toUpperCase())}
          onBlur={() => handleBlur('studentId')}
          error={showError('studentId')}
          inputProps={{
            placeholder: 'SC-YYYY-NNNN',
            autoCapitalize: 'characters',
            returnKeyType: 'next',
            onSubmitEditing: () => emailRef.current?.focus(),
          }}
        />

        <FormField
          label="Email trường"
          value={values.email}
          inputRef={emailRef}
          onChangeText={text => updateField('email', text)}
          onBlur={() => handleBlur('email')}
          error={showError('email')}
          inputProps={{
            placeholder: 'tensv@smartcampus.edu.vn',
            keyboardType: 'email-address',
            autoCapitalize: 'none',
            autoComplete: 'email',
            returnKeyType: 'next',
            onSubmitEditing: () => programRef.current?.focus(),
          }}
        />

        <FormField
          label="Ngành đào tạo"
          value={values.program}
          inputRef={programRef}
          onChangeText={text => updateField('program', text)}
          onBlur={() => handleBlur('program')}
          error={showError('program')}
          inputProps={{
            placeholder: 'VD: Kỹ thuật Phần mềm',
            returnKeyType: 'next',
            onSubmitEditing: () => bioRef.current?.focus(),
          }}
        />

        <FormField
          label="Giới thiệu bản thân"
          value={values.bio}
          inputRef={bioRef}
          maxLength={240}
          onChangeText={text => updateField('bio', text)}
          onBlur={() => handleBlur('bio')}
          error={showError('bio')}
          inputProps={{
            placeholder: 'Mô tả ngắn gọn về bạn...',
            multiline: true,
            numberOfLines: 3,
            returnKeyType: 'done',
          }}
        />

        <View style={styles.submitWrapper}>
          <PrimaryButton
            title="LƯU THÔNG TIN HỒ SƠ"
            loading={loading}
            onPress={handleSubmit}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
  },
  formTitle: {
    ...typography.header,
    color: colors.primaryDark,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  submitWrapper: {
    marginTop: spacing.sm,
  },
});