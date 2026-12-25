// ============================================================
// Reusable input field: react-hook-form + Paper TextInput + error message
// ============================================================
import { useState } from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { View } from 'react-native';
import { HelperText, TextInput } from 'react-native-paper';

type Props<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label: string;
  secure?: boolean;       // password field hole true
  keyboardType?: 'default' | 'email-address';
};

export default function FormInput<T extends FieldValues>({
  control, name, label, secure, keyboardType = 'default',
}: Props<T>) {
  const [hidden, setHidden] = useState(!!secure); // password lukano/dekhano

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View style={{ marginBottom: 6 }}>
          <TextInput
            mode="outlined"
            label={label}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            secureTextEntry={hidden}
            autoCapitalize="none"
            keyboardType={keyboardType}
            error={!!error}
            right={
              secure ? (
                <TextInput.Icon icon={hidden ? 'eye' : 'eye-off'} onPress={() => setHidden(!hidden)} />
              ) : undefined
            }
          />
          <HelperText type="error" visible={!!error}>
            {error?.message}
          </HelperText>
        </View>
      )}
    />
  );
}