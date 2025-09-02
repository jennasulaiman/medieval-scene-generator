/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

/* eslint-disable */
import * as React from "react";
import {
  Badge,
  Button,
  Divider,
  Flex,
  Grid,
  Icon,
  ScrollView,
  Text,
  TextField,
  useTheme,
} from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getScene } from "../graphql/queries";
import { updateScene } from "../graphql/mutations";
const client = generateClient();
function ArrayField({
  items = [],
  onChange,
  label,
  inputFieldRef,
  children,
  hasError,
  setFieldValue,
  currentFieldValue,
  defaultFieldValue,
  lengthLimit,
  getBadgeText,
  runValidationTasks,
  errorMessage,
}) {
  const labelElement = <Text>{label}</Text>;
  const {
    tokens: {
      components: {
        fieldmessages: { error: errorStyles },
      },
    },
  } = useTheme();
  const [selectedBadgeIndex, setSelectedBadgeIndex] = React.useState();
  const [isEditing, setIsEditing] = React.useState();
  React.useEffect(() => {
    if (isEditing) {
      inputFieldRef?.current?.focus();
    }
  }, [isEditing]);
  const removeItem = async (removeIndex) => {
    const newItems = items.filter((value, index) => index !== removeIndex);
    await onChange(newItems);
    setSelectedBadgeIndex(undefined);
  };
  const addItem = async () => {
    const { hasError } = runValidationTasks();
    if (
      currentFieldValue !== undefined &&
      currentFieldValue !== null &&
      currentFieldValue !== "" &&
      !hasError
    ) {
      const newItems = [...items];
      if (selectedBadgeIndex !== undefined) {
        newItems[selectedBadgeIndex] = currentFieldValue;
        setSelectedBadgeIndex(undefined);
      } else {
        newItems.push(currentFieldValue);
      }
      await onChange(newItems);
      setIsEditing(false);
    }
  };
  const arraySection = (
    <React.Fragment>
      {!!items?.length && (
        <ScrollView height="inherit" width="inherit" maxHeight={"7rem"}>
          {items.map((value, index) => {
            return (
              <Badge
                key={index}
                style={{
                  cursor: "pointer",
                  alignItems: "center",
                  marginRight: 3,
                  marginTop: 3,
                  backgroundColor:
                    index === selectedBadgeIndex ? "#B8CEF9" : "",
                }}
                onClick={() => {
                  setSelectedBadgeIndex(index);
                  setFieldValue(items[index]);
                  setIsEditing(true);
                }}
              >
                {getBadgeText ? getBadgeText(value) : value.toString()}
                <Icon
                  style={{
                    cursor: "pointer",
                    paddingLeft: 3,
                    width: 20,
                    height: 20,
                  }}
                  viewBox={{ width: 20, height: 20 }}
                  paths={[
                    {
                      d: "M10 10l5.09-5.09L10 10l5.09 5.09L10 10zm0 0L4.91 4.91 10 10l-5.09 5.09L10 10z",
                      stroke: "black",
                    },
                  ]}
                  ariaLabel="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    removeItem(index);
                  }}
                />
              </Badge>
            );
          })}
        </ScrollView>
      )}
      <Divider orientation="horizontal" marginTop={5} />
    </React.Fragment>
  );
  if (lengthLimit !== undefined && items.length >= lengthLimit && !isEditing) {
    return (
      <React.Fragment>
        {labelElement}
        {arraySection}
      </React.Fragment>
    );
  }
  return (
    <React.Fragment>
      {labelElement}
      {isEditing && children}
      {!isEditing ? (
        <>
          <Button
            onClick={() => {
              setIsEditing(true);
            }}
          >
            Add item
          </Button>
          {errorMessage && hasError && (
            <Text color={errorStyles.color} fontSize={errorStyles.fontSize}>
              {errorMessage}
            </Text>
          )}
        </>
      ) : (
        <Flex justifyContent="flex-end">
          {(currentFieldValue || isEditing) && (
            <Button
              children="Cancel"
              type="button"
              size="small"
              onClick={() => {
                setFieldValue(defaultFieldValue);
                setIsEditing(false);
                setSelectedBadgeIndex(undefined);
              }}
            ></Button>
          )}
          <Button size="small" variation="link" onClick={addItem}>
            {selectedBadgeIndex !== undefined ? "Save" : "Add"}
          </Button>
        </Flex>
      )}
      {arraySection}
    </React.Fragment>
  );
}
export default function SceneUpdateForm(props) {
  const {
    id: idProp,
    scene: sceneModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    title: "",
    prompt: "",
    environmentType: "",
    lighting: "",
    weatherCondition: "",
    artStyle: "",
    characterCount: "",
    mood: "",
    generatedAssets: [],
    ragContext: [],
    knowledgeBaseQuery: "",
    bedrockResponse: "",
    imageUrl: "",
    videoUrl: "",
    jobArn: "",
    status: "",
    createdAt: "",
    updatedAt: "",
    owner: "",
  };
  const [title, setTitle] = React.useState(initialValues.title);
  const [prompt, setPrompt] = React.useState(initialValues.prompt);
  const [environmentType, setEnvironmentType] = React.useState(
    initialValues.environmentType
  );
  const [lighting, setLighting] = React.useState(initialValues.lighting);
  const [weatherCondition, setWeatherCondition] = React.useState(
    initialValues.weatherCondition
  );
  const [artStyle, setArtStyle] = React.useState(initialValues.artStyle);
  const [characterCount, setCharacterCount] = React.useState(
    initialValues.characterCount
  );
  const [mood, setMood] = React.useState(initialValues.mood);
  const [generatedAssets, setGeneratedAssets] = React.useState(
    initialValues.generatedAssets
  );
  const [ragContext, setRagContext] = React.useState(initialValues.ragContext);
  const [knowledgeBaseQuery, setKnowledgeBaseQuery] = React.useState(
    initialValues.knowledgeBaseQuery
  );
  const [bedrockResponse, setBedrockResponse] = React.useState(
    initialValues.bedrockResponse
  );
  const [imageUrl, setImageUrl] = React.useState(initialValues.imageUrl);
  const [videoUrl, setVideoUrl] = React.useState(initialValues.videoUrl);
  const [jobArn, setJobArn] = React.useState(initialValues.jobArn);
  const [status, setStatus] = React.useState(initialValues.status);
  const [createdAt, setCreatedAt] = React.useState(initialValues.createdAt);
  const [updatedAt, setUpdatedAt] = React.useState(initialValues.updatedAt);
  const [owner, setOwner] = React.useState(initialValues.owner);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = sceneRecord
      ? { ...initialValues, ...sceneRecord }
      : initialValues;
    setTitle(cleanValues.title);
    setPrompt(cleanValues.prompt);
    setEnvironmentType(cleanValues.environmentType);
    setLighting(cleanValues.lighting);
    setWeatherCondition(cleanValues.weatherCondition);
    setArtStyle(cleanValues.artStyle);
    setCharacterCount(cleanValues.characterCount);
    setMood(cleanValues.mood);
    setGeneratedAssets(cleanValues.generatedAssets ?? []);
    setCurrentGeneratedAssetsValue("");
    setRagContext(cleanValues.ragContext ?? []);
    setCurrentRagContextValue("");
    setKnowledgeBaseQuery(cleanValues.knowledgeBaseQuery);
    setBedrockResponse(cleanValues.bedrockResponse);
    setImageUrl(cleanValues.imageUrl);
    setVideoUrl(cleanValues.videoUrl);
    setJobArn(cleanValues.jobArn);
    setStatus(cleanValues.status);
    setCreatedAt(cleanValues.createdAt);
    setUpdatedAt(cleanValues.updatedAt);
    setOwner(cleanValues.owner);
    setErrors({});
  };
  const [sceneRecord, setSceneRecord] = React.useState(sceneModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await client.graphql({
              query: getScene.replaceAll("__typename", ""),
              variables: { id: idProp },
            })
          )?.data?.getScene
        : sceneModelProp;
      setSceneRecord(record);
    };
    queryData();
  }, [idProp, sceneModelProp]);
  React.useEffect(resetStateValues, [sceneRecord]);
  const [currentGeneratedAssetsValue, setCurrentGeneratedAssetsValue] =
    React.useState("");
  const generatedAssetsRef = React.createRef();
  const [currentRagContextValue, setCurrentRagContextValue] =
    React.useState("");
  const ragContextRef = React.createRef();
  const validations = {
    title: [{ type: "Required" }],
    prompt: [{ type: "Required" }],
    environmentType: [],
    lighting: [],
    weatherCondition: [],
    artStyle: [],
    characterCount: [],
    mood: [],
    generatedAssets: [],
    ragContext: [],
    knowledgeBaseQuery: [],
    bedrockResponse: [],
    imageUrl: [],
    videoUrl: [],
    jobArn: [],
    status: [],
    createdAt: [],
    updatedAt: [],
    owner: [],
  };
  const runValidationTasks = async (
    fieldName,
    currentValue,
    getDisplayValue
  ) => {
    const value =
      currentValue && getDisplayValue
        ? getDisplayValue(currentValue)
        : currentValue;
    let validationResponse = validateField(value, validations[fieldName]);
    const customValidator = fetchByPath(onValidate, fieldName);
    if (customValidator) {
      validationResponse = await customValidator(value, validationResponse);
    }
    setErrors((errors) => ({ ...errors, [fieldName]: validationResponse }));
    return validationResponse;
  };
  const convertToLocal = (date) => {
    const df = new Intl.DateTimeFormat("default", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      calendar: "iso8601",
      numberingSystem: "latn",
      hourCycle: "h23",
    });
    const parts = df.formatToParts(date).reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});
    return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
  };
  return (
    <Grid
      as="form"
      rowGap="15px"
      columnGap="15px"
      padding="20px"
      onSubmit={async (event) => {
        event.preventDefault();
        let modelFields = {
          title,
          prompt,
          environmentType: environmentType ?? null,
          lighting: lighting ?? null,
          weatherCondition: weatherCondition ?? null,
          artStyle: artStyle ?? null,
          characterCount: characterCount ?? null,
          mood: mood ?? null,
          generatedAssets: generatedAssets ?? null,
          ragContext: ragContext ?? null,
          knowledgeBaseQuery: knowledgeBaseQuery ?? null,
          bedrockResponse: bedrockResponse ?? null,
          imageUrl: imageUrl ?? null,
          videoUrl: videoUrl ?? null,
          jobArn: jobArn ?? null,
          status: status ?? null,
          createdAt: createdAt ?? null,
          updatedAt: updatedAt ?? null,
          owner: owner ?? null,
        };
        const validationResponses = await Promise.all(
          Object.keys(validations).reduce((promises, fieldName) => {
            if (Array.isArray(modelFields[fieldName])) {
              promises.push(
                ...modelFields[fieldName].map((item) =>
                  runValidationTasks(fieldName, item)
                )
              );
              return promises;
            }
            promises.push(
              runValidationTasks(fieldName, modelFields[fieldName])
            );
            return promises;
          }, [])
        );
        if (validationResponses.some((r) => r.hasError)) {
          return;
        }
        if (onSubmit) {
          modelFields = onSubmit(modelFields);
        }
        try {
          Object.entries(modelFields).forEach(([key, value]) => {
            if (typeof value === "string" && value === "") {
              modelFields[key] = null;
            }
          });
          await client.graphql({
            query: updateScene.replaceAll("__typename", ""),
            variables: {
              input: {
                id: sceneRecord.id,
                ...modelFields,
              },
            },
          });
          if (onSuccess) {
            onSuccess(modelFields);
          }
        } catch (err) {
          if (onError) {
            const messages = err.errors.map((e) => e.message).join("\n");
            onError(modelFields, messages);
          }
        }
      }}
      {...getOverrideProps(overrides, "SceneUpdateForm")}
      {...rest}
    >
      <TextField
        label="Title"
        isRequired={true}
        isReadOnly={false}
        value={title}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title: value,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.title ?? value;
          }
          if (errors.title?.hasError) {
            runValidationTasks("title", value);
          }
          setTitle(value);
        }}
        onBlur={() => runValidationTasks("title", title)}
        errorMessage={errors.title?.errorMessage}
        hasError={errors.title?.hasError}
        {...getOverrideProps(overrides, "title")}
      ></TextField>
      <TextField
        label="Prompt"
        isRequired={true}
        isReadOnly={false}
        value={prompt}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt: value,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.prompt ?? value;
          }
          if (errors.prompt?.hasError) {
            runValidationTasks("prompt", value);
          }
          setPrompt(value);
        }}
        onBlur={() => runValidationTasks("prompt", prompt)}
        errorMessage={errors.prompt?.errorMessage}
        hasError={errors.prompt?.hasError}
        {...getOverrideProps(overrides, "prompt")}
      ></TextField>
      <TextField
        label="Environment type"
        isRequired={false}
        isReadOnly={false}
        value={environmentType}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType: value,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.environmentType ?? value;
          }
          if (errors.environmentType?.hasError) {
            runValidationTasks("environmentType", value);
          }
          setEnvironmentType(value);
        }}
        onBlur={() => runValidationTasks("environmentType", environmentType)}
        errorMessage={errors.environmentType?.errorMessage}
        hasError={errors.environmentType?.hasError}
        {...getOverrideProps(overrides, "environmentType")}
      ></TextField>
      <TextField
        label="Lighting"
        isRequired={false}
        isReadOnly={false}
        value={lighting}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting: value,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.lighting ?? value;
          }
          if (errors.lighting?.hasError) {
            runValidationTasks("lighting", value);
          }
          setLighting(value);
        }}
        onBlur={() => runValidationTasks("lighting", lighting)}
        errorMessage={errors.lighting?.errorMessage}
        hasError={errors.lighting?.hasError}
        {...getOverrideProps(overrides, "lighting")}
      ></TextField>
      <TextField
        label="Weather condition"
        isRequired={false}
        isReadOnly={false}
        value={weatherCondition}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition: value,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.weatherCondition ?? value;
          }
          if (errors.weatherCondition?.hasError) {
            runValidationTasks("weatherCondition", value);
          }
          setWeatherCondition(value);
        }}
        onBlur={() => runValidationTasks("weatherCondition", weatherCondition)}
        errorMessage={errors.weatherCondition?.errorMessage}
        hasError={errors.weatherCondition?.hasError}
        {...getOverrideProps(overrides, "weatherCondition")}
      ></TextField>
      <TextField
        label="Art style"
        isRequired={false}
        isReadOnly={false}
        value={artStyle}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle: value,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.artStyle ?? value;
          }
          if (errors.artStyle?.hasError) {
            runValidationTasks("artStyle", value);
          }
          setArtStyle(value);
        }}
        onBlur={() => runValidationTasks("artStyle", artStyle)}
        errorMessage={errors.artStyle?.errorMessage}
        hasError={errors.artStyle?.hasError}
        {...getOverrideProps(overrides, "artStyle")}
      ></TextField>
      <TextField
        label="Character count"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={characterCount}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount: value,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.characterCount ?? value;
          }
          if (errors.characterCount?.hasError) {
            runValidationTasks("characterCount", value);
          }
          setCharacterCount(value);
        }}
        onBlur={() => runValidationTasks("characterCount", characterCount)}
        errorMessage={errors.characterCount?.errorMessage}
        hasError={errors.characterCount?.hasError}
        {...getOverrideProps(overrides, "characterCount")}
      ></TextField>
      <TextField
        label="Mood"
        isRequired={false}
        isReadOnly={false}
        value={mood}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood: value,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.mood ?? value;
          }
          if (errors.mood?.hasError) {
            runValidationTasks("mood", value);
          }
          setMood(value);
        }}
        onBlur={() => runValidationTasks("mood", mood)}
        errorMessage={errors.mood?.errorMessage}
        hasError={errors.mood?.hasError}
        {...getOverrideProps(overrides, "mood")}
      ></TextField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets: values,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            values = result?.generatedAssets ?? values;
          }
          setGeneratedAssets(values);
          setCurrentGeneratedAssetsValue("");
        }}
        currentFieldValue={currentGeneratedAssetsValue}
        label={"Generated assets"}
        items={generatedAssets}
        hasError={errors?.generatedAssets?.hasError}
        runValidationTasks={async () =>
          await runValidationTasks(
            "generatedAssets",
            currentGeneratedAssetsValue
          )
        }
        errorMessage={errors?.generatedAssets?.errorMessage}
        setFieldValue={setCurrentGeneratedAssetsValue}
        inputFieldRef={generatedAssetsRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Generated assets"
          isRequired={false}
          isReadOnly={false}
          value={currentGeneratedAssetsValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.generatedAssets?.hasError) {
              runValidationTasks("generatedAssets", value);
            }
            setCurrentGeneratedAssetsValue(value);
          }}
          onBlur={() =>
            runValidationTasks("generatedAssets", currentGeneratedAssetsValue)
          }
          errorMessage={errors.generatedAssets?.errorMessage}
          hasError={errors.generatedAssets?.hasError}
          ref={generatedAssetsRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "generatedAssets")}
        ></TextField>
      </ArrayField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext: values,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            values = result?.ragContext ?? values;
          }
          setRagContext(values);
          setCurrentRagContextValue("");
        }}
        currentFieldValue={currentRagContextValue}
        label={"Rag context"}
        items={ragContext}
        hasError={errors?.ragContext?.hasError}
        runValidationTasks={async () =>
          await runValidationTasks("ragContext", currentRagContextValue)
        }
        errorMessage={errors?.ragContext?.errorMessage}
        setFieldValue={setCurrentRagContextValue}
        inputFieldRef={ragContextRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Rag context"
          isRequired={false}
          isReadOnly={false}
          value={currentRagContextValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.ragContext?.hasError) {
              runValidationTasks("ragContext", value);
            }
            setCurrentRagContextValue(value);
          }}
          onBlur={() =>
            runValidationTasks("ragContext", currentRagContextValue)
          }
          errorMessage={errors.ragContext?.errorMessage}
          hasError={errors.ragContext?.hasError}
          ref={ragContextRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "ragContext")}
        ></TextField>
      </ArrayField>
      <TextField
        label="Knowledge base query"
        isRequired={false}
        isReadOnly={false}
        value={knowledgeBaseQuery}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery: value,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.knowledgeBaseQuery ?? value;
          }
          if (errors.knowledgeBaseQuery?.hasError) {
            runValidationTasks("knowledgeBaseQuery", value);
          }
          setKnowledgeBaseQuery(value);
        }}
        onBlur={() =>
          runValidationTasks("knowledgeBaseQuery", knowledgeBaseQuery)
        }
        errorMessage={errors.knowledgeBaseQuery?.errorMessage}
        hasError={errors.knowledgeBaseQuery?.hasError}
        {...getOverrideProps(overrides, "knowledgeBaseQuery")}
      ></TextField>
      <TextField
        label="Bedrock response"
        isRequired={false}
        isReadOnly={false}
        value={bedrockResponse}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse: value,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.bedrockResponse ?? value;
          }
          if (errors.bedrockResponse?.hasError) {
            runValidationTasks("bedrockResponse", value);
          }
          setBedrockResponse(value);
        }}
        onBlur={() => runValidationTasks("bedrockResponse", bedrockResponse)}
        errorMessage={errors.bedrockResponse?.errorMessage}
        hasError={errors.bedrockResponse?.hasError}
        {...getOverrideProps(overrides, "bedrockResponse")}
      ></TextField>
      <TextField
        label="Image url"
        isRequired={false}
        isReadOnly={false}
        value={imageUrl}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl: value,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.imageUrl ?? value;
          }
          if (errors.imageUrl?.hasError) {
            runValidationTasks("imageUrl", value);
          }
          setImageUrl(value);
        }}
        onBlur={() => runValidationTasks("imageUrl", imageUrl)}
        errorMessage={errors.imageUrl?.errorMessage}
        hasError={errors.imageUrl?.hasError}
        {...getOverrideProps(overrides, "imageUrl")}
      ></TextField>
      <TextField
        label="Video url"
        isRequired={false}
        isReadOnly={false}
        value={videoUrl}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl: value,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.videoUrl ?? value;
          }
          if (errors.videoUrl?.hasError) {
            runValidationTasks("videoUrl", value);
          }
          setVideoUrl(value);
        }}
        onBlur={() => runValidationTasks("videoUrl", videoUrl)}
        errorMessage={errors.videoUrl?.errorMessage}
        hasError={errors.videoUrl?.hasError}
        {...getOverrideProps(overrides, "videoUrl")}
      ></TextField>
      <TextField
        label="Job arn"
        isRequired={false}
        isReadOnly={false}
        value={jobArn}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn: value,
              status,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.jobArn ?? value;
          }
          if (errors.jobArn?.hasError) {
            runValidationTasks("jobArn", value);
          }
          setJobArn(value);
        }}
        onBlur={() => runValidationTasks("jobArn", jobArn)}
        errorMessage={errors.jobArn?.errorMessage}
        hasError={errors.jobArn?.hasError}
        {...getOverrideProps(overrides, "jobArn")}
      ></TextField>
      <TextField
        label="Status"
        isRequired={false}
        isReadOnly={false}
        value={status}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status: value,
              createdAt,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.status ?? value;
          }
          if (errors.status?.hasError) {
            runValidationTasks("status", value);
          }
          setStatus(value);
        }}
        onBlur={() => runValidationTasks("status", status)}
        errorMessage={errors.status?.errorMessage}
        hasError={errors.status?.hasError}
        {...getOverrideProps(overrides, "status")}
      ></TextField>
      <TextField
        label="Created at"
        isRequired={false}
        isReadOnly={false}
        type="datetime-local"
        value={createdAt && convertToLocal(new Date(createdAt))}
        onChange={(e) => {
          let value =
            e.target.value === "" ? "" : new Date(e.target.value).toISOString();
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt: value,
              updatedAt,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.createdAt ?? value;
          }
          if (errors.createdAt?.hasError) {
            runValidationTasks("createdAt", value);
          }
          setCreatedAt(value);
        }}
        onBlur={() => runValidationTasks("createdAt", createdAt)}
        errorMessage={errors.createdAt?.errorMessage}
        hasError={errors.createdAt?.hasError}
        {...getOverrideProps(overrides, "createdAt")}
      ></TextField>
      <TextField
        label="Updated at"
        isRequired={false}
        isReadOnly={false}
        type="datetime-local"
        value={updatedAt && convertToLocal(new Date(updatedAt))}
        onChange={(e) => {
          let value =
            e.target.value === "" ? "" : new Date(e.target.value).toISOString();
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt: value,
              owner,
            };
            const result = onChange(modelFields);
            value = result?.updatedAt ?? value;
          }
          if (errors.updatedAt?.hasError) {
            runValidationTasks("updatedAt", value);
          }
          setUpdatedAt(value);
        }}
        onBlur={() => runValidationTasks("updatedAt", updatedAt)}
        errorMessage={errors.updatedAt?.errorMessage}
        hasError={errors.updatedAt?.hasError}
        {...getOverrideProps(overrides, "updatedAt")}
      ></TextField>
      <TextField
        label="Owner"
        isRequired={false}
        isReadOnly={false}
        value={owner}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              prompt,
              environmentType,
              lighting,
              weatherCondition,
              artStyle,
              characterCount,
              mood,
              generatedAssets,
              ragContext,
              knowledgeBaseQuery,
              bedrockResponse,
              imageUrl,
              videoUrl,
              jobArn,
              status,
              createdAt,
              updatedAt,
              owner: value,
            };
            const result = onChange(modelFields);
            value = result?.owner ?? value;
          }
          if (errors.owner?.hasError) {
            runValidationTasks("owner", value);
          }
          setOwner(value);
        }}
        onBlur={() => runValidationTasks("owner", owner)}
        errorMessage={errors.owner?.errorMessage}
        hasError={errors.owner?.hasError}
        {...getOverrideProps(overrides, "owner")}
      ></TextField>
      <Flex
        justifyContent="space-between"
        {...getOverrideProps(overrides, "CTAFlex")}
      >
        <Button
          children="Reset"
          type="reset"
          onClick={(event) => {
            event.preventDefault();
            resetStateValues();
          }}
          isDisabled={!(idProp || sceneModelProp)}
          {...getOverrideProps(overrides, "ResetButton")}
        ></Button>
        <Flex
          gap="15px"
          {...getOverrideProps(overrides, "RightAlignCTASubFlex")}
        >
          <Button
            children="Submit"
            type="submit"
            variation="primary"
            isDisabled={
              !(idProp || sceneModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
