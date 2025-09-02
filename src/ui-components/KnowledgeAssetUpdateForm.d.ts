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
export declare type KnowledgeAssetUpdateFormInputValues = {
    name?: string;
    type?: string;
    s3Key?: string;
    metadata?: string;
    tags?: string[];
    createdAt?: string;
    updatedAt?: string;
};
export declare type KnowledgeAssetUpdateFormValidationValues = {
    name?: ValidationFunction<string>;
    type?: ValidationFunction<string>;
    s3Key?: ValidationFunction<string>;
    metadata?: ValidationFunction<string>;
    tags?: ValidationFunction<string>;
    createdAt?: ValidationFunction<string>;
    updatedAt?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type KnowledgeAssetUpdateFormOverridesProps = {
    KnowledgeAssetUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    type?: PrimitiveOverrideProps<TextFieldProps>;
    s3Key?: PrimitiveOverrideProps<TextFieldProps>;
    metadata?: PrimitiveOverrideProps<TextFieldProps>;
    tags?: PrimitiveOverrideProps<TextFieldProps>;
    createdAt?: PrimitiveOverrideProps<TextFieldProps>;
    updatedAt?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type KnowledgeAssetUpdateFormProps = React.PropsWithChildren<{
    overrides?: KnowledgeAssetUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    knowledgeAsset?: any;
    onSubmit?: (fields: KnowledgeAssetUpdateFormInputValues) => KnowledgeAssetUpdateFormInputValues;
    onSuccess?: (fields: KnowledgeAssetUpdateFormInputValues) => void;
    onError?: (fields: KnowledgeAssetUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: KnowledgeAssetUpdateFormInputValues) => KnowledgeAssetUpdateFormInputValues;
    onValidate?: KnowledgeAssetUpdateFormValidationValues;
} & React.CSSProperties>;
export default function KnowledgeAssetUpdateForm(props: KnowledgeAssetUpdateFormProps): React.ReactElement;
