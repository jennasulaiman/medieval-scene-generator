/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
export declare type EscapeHatchProps = {
    [elementHierarchy: string]: Record<string, unknown>;
} | null;
export declare type VariantValues = {
    [key: string]: string;
};
export declare type Variant = {
    variantValues: VariantValues;
    overrides: EscapeHatchProps;
};
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type SceneUpdateFormInputValues = {
    title?: string;
    prompt?: string;
    environmentType?: string;
    lighting?: string;
    weatherCondition?: string;
    artStyle?: string;
    characterCount?: number;
    mood?: string;
    generatedAssets?: string[];
    ragContext?: string[];
    knowledgeBaseQuery?: string;
    bedrockResponse?: string;
    imageUrl?: string;
    videoUrl?: string;
    jobArn?: string;
    status?: string;
    createdAt?: string;
    updatedAt?: string;
    owner?: string;
};
export declare type SceneUpdateFormValidationValues = {
    title?: ValidationFunction<string>;
    prompt?: ValidationFunction<string>;
    environmentType?: ValidationFunction<string>;
    lighting?: ValidationFunction<string>;
    weatherCondition?: ValidationFunction<string>;
    artStyle?: ValidationFunction<string>;
    characterCount?: ValidationFunction<number>;
    mood?: ValidationFunction<string>;
    generatedAssets?: ValidationFunction<string>;
    ragContext?: ValidationFunction<string>;
    knowledgeBaseQuery?: ValidationFunction<string>;
    bedrockResponse?: ValidationFunction<string>;
    imageUrl?: ValidationFunction<string>;
    videoUrl?: ValidationFunction<string>;
    jobArn?: ValidationFunction<string>;
    status?: ValidationFunction<string>;
    createdAt?: ValidationFunction<string>;
    updatedAt?: ValidationFunction<string>;
    owner?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type SceneUpdateFormOverridesProps = {
    SceneUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    title?: PrimitiveOverrideProps<TextFieldProps>;
    prompt?: PrimitiveOverrideProps<TextFieldProps>;
    environmentType?: PrimitiveOverrideProps<TextFieldProps>;
    lighting?: PrimitiveOverrideProps<TextFieldProps>;
    weatherCondition?: PrimitiveOverrideProps<TextFieldProps>;
    artStyle?: PrimitiveOverrideProps<TextFieldProps>;
    characterCount?: PrimitiveOverrideProps<TextFieldProps>;
    mood?: PrimitiveOverrideProps<TextFieldProps>;
    generatedAssets?: PrimitiveOverrideProps<TextFieldProps>;
    ragContext?: PrimitiveOverrideProps<TextFieldProps>;
    knowledgeBaseQuery?: PrimitiveOverrideProps<TextFieldProps>;
    bedrockResponse?: PrimitiveOverrideProps<TextFieldProps>;
    imageUrl?: PrimitiveOverrideProps<TextFieldProps>;
    videoUrl?: PrimitiveOverrideProps<TextFieldProps>;
    jobArn?: PrimitiveOverrideProps<TextFieldProps>;
    status?: PrimitiveOverrideProps<TextFieldProps>;
    createdAt?: PrimitiveOverrideProps<TextFieldProps>;
    updatedAt?: PrimitiveOverrideProps<TextFieldProps>;
    owner?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type SceneUpdateFormProps = React.PropsWithChildren<{
    overrides?: SceneUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    scene?: any;
    onSubmit?: (fields: SceneUpdateFormInputValues) => SceneUpdateFormInputValues;
    onSuccess?: (fields: SceneUpdateFormInputValues) => void;
    onError?: (fields: SceneUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: SceneUpdateFormInputValues) => SceneUpdateFormInputValues;
    onValidate?: SceneUpdateFormValidationValues;
} & React.CSSProperties>;
export default function SceneUpdateForm(props: SceneUpdateFormProps): React.ReactElement;
