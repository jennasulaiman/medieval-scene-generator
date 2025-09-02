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
export declare type KnowledgeAssetCreateFormInputValues = {
    name?: string;
    type?: string;
    s3Key?: string;
    metadata?: string;
    tags?: string[];
    createdAt?: string;
    updatedAt?: string;
};
export declare type KnowledgeAssetCreateFormValidationValues = {
    name?: ValidationFunction<string>;
    type?: ValidationFunction<string>;
    s3Key?: ValidationFunction<string>;
    metadata?: ValidationFunction<string>;
    tags?: ValidationFunction<string>;
    createdAt?: ValidationFunction<string>;
    updatedAt?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type KnowledgeAssetCreateFormOverridesProps = {
    KnowledgeAssetCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    type?: PrimitiveOverrideProps<TextFieldProps>;
    s3Key?: PrimitiveOverrideProps<TextFieldProps>;
    metadata?: PrimitiveOverrideProps<TextFieldProps>;
    tags?: PrimitiveOverrideProps<TextFieldProps>;
    createdAt?: PrimitiveOverrideProps<TextFieldProps>;
    updatedAt?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type KnowledgeAssetCreateFormProps = React.PropsWithChildren<{
    overrides?: KnowledgeAssetCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: KnowledgeAssetCreateFormInputValues) => KnowledgeAssetCreateFormInputValues;
    onSuccess?: (fields: KnowledgeAssetCreateFormInputValues) => void;
    onError?: (fields: KnowledgeAssetCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: KnowledgeAssetCreateFormInputValues) => KnowledgeAssetCreateFormInputValues;
    onValidate?: KnowledgeAssetCreateFormValidationValues;
} & React.CSSProperties>;
export default function KnowledgeAssetCreateForm(props: KnowledgeAssetCreateFormProps): React.ReactElement;
