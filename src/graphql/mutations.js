/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const generateScene = /* GraphQL */ `
  mutation GenerateScene($input: GenerateSceneInput!) {
    generateScene(input: $input) {
      id
      title
      prompt
      environmentType
      lighting
      weatherCondition
      artStyle
      characterCount
      mood
      generatedAssets
      ragContext
      knowledgeBaseQuery
      bedrockResponse
      imageUrl
      videoUrl
      jobArn
      status
      createdAt
      updatedAt
      owner
      projectScenesId
      __typename
    }
  }
`;
export const generateVideo = /* GraphQL */ `
  mutation GenerateVideo($input: GenerateVideoInput!) {
    generateVideo(input: $input) {
      id
      title
      prompt
      environmentType
      lighting
      weatherCondition
      artStyle
      characterCount
      mood
      videoUrl
      jobArn
      duration
      status
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const checkVideoStatus = /* GraphQL */ `
  mutation CheckVideoStatus($jobArn: String!) {
    checkVideoStatus(jobArn: $jobArn) {
      status
      videoUrl
      error
      jobArn
      __typename
    }
  }
`;
export const createScene = /* GraphQL */ `
  mutation CreateScene(
    $input: CreateSceneInput!
    $condition: ModelSceneConditionInput
  ) {
    createScene(input: $input, condition: $condition) {
      id
      title
      prompt
      environmentType
      lighting
      weatherCondition
      artStyle
      characterCount
      mood
      generatedAssets
      ragContext
      knowledgeBaseQuery
      bedrockResponse
      imageUrl
      videoUrl
      jobArn
      status
      createdAt
      updatedAt
      owner
      projectScenesId
      __typename
    }
  }
`;
export const updateScene = /* GraphQL */ `
  mutation UpdateScene(
    $input: UpdateSceneInput!
    $condition: ModelSceneConditionInput
  ) {
    updateScene(input: $input, condition: $condition) {
      id
      title
      prompt
      environmentType
      lighting
      weatherCondition
      artStyle
      characterCount
      mood
      generatedAssets
      ragContext
      knowledgeBaseQuery
      bedrockResponse
      imageUrl
      videoUrl
      jobArn
      status
      createdAt
      updatedAt
      owner
      projectScenesId
      __typename
    }
  }
`;
export const deleteScene = /* GraphQL */ `
  mutation DeleteScene(
    $input: DeleteSceneInput!
    $condition: ModelSceneConditionInput
  ) {
    deleteScene(input: $input, condition: $condition) {
      id
      title
      prompt
      environmentType
      lighting
      weatherCondition
      artStyle
      characterCount
      mood
      generatedAssets
      ragContext
      knowledgeBaseQuery
      bedrockResponse
      imageUrl
      videoUrl
      jobArn
      status
      createdAt
      updatedAt
      owner
      projectScenesId
      __typename
    }
  }
`;
export const createProject = /* GraphQL */ `
  mutation CreateProject(
    $input: CreateProjectInput!
    $condition: ModelProjectConditionInput
  ) {
    createProject(input: $input, condition: $condition) {
      id
      name
      description
      scenes {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const updateProject = /* GraphQL */ `
  mutation UpdateProject(
    $input: UpdateProjectInput!
    $condition: ModelProjectConditionInput
  ) {
    updateProject(input: $input, condition: $condition) {
      id
      name
      description
      scenes {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const deleteProject = /* GraphQL */ `
  mutation DeleteProject(
    $input: DeleteProjectInput!
    $condition: ModelProjectConditionInput
  ) {
    deleteProject(input: $input, condition: $condition) {
      id
      name
      description
      scenes {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const createKnowledgeAsset = /* GraphQL */ `
  mutation CreateKnowledgeAsset(
    $input: CreateKnowledgeAssetInput!
    $condition: ModelKnowledgeAssetConditionInput
  ) {
    createKnowledgeAsset(input: $input, condition: $condition) {
      id
      name
      type
      s3Key
      metadata
      tags
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const updateKnowledgeAsset = /* GraphQL */ `
  mutation UpdateKnowledgeAsset(
    $input: UpdateKnowledgeAssetInput!
    $condition: ModelKnowledgeAssetConditionInput
  ) {
    updateKnowledgeAsset(input: $input, condition: $condition) {
      id
      name
      type
      s3Key
      metadata
      tags
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const deleteKnowledgeAsset = /* GraphQL */ `
  mutation DeleteKnowledgeAsset(
    $input: DeleteKnowledgeAssetInput!
    $condition: ModelKnowledgeAssetConditionInput
  ) {
    deleteKnowledgeAsset(input: $input, condition: $condition) {
      id
      name
      type
      s3Key
      metadata
      tags
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
