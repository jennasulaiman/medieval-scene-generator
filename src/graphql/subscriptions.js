/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const onCreateScene = /* GraphQL */ `
  subscription OnCreateScene($filter: ModelSubscriptionSceneFilterInput) {
    onCreateScene(filter: $filter) {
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
export const onUpdateScene = /* GraphQL */ `
  subscription OnUpdateScene($filter: ModelSubscriptionSceneFilterInput) {
    onUpdateScene(filter: $filter) {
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
export const onDeleteScene = /* GraphQL */ `
  subscription OnDeleteScene($filter: ModelSubscriptionSceneFilterInput) {
    onDeleteScene(filter: $filter) {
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
export const onCreateProject = /* GraphQL */ `
  subscription OnCreateProject(
    $filter: ModelSubscriptionProjectFilterInput
    $owner: String
  ) {
    onCreateProject(filter: $filter, owner: $owner) {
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
export const onUpdateProject = /* GraphQL */ `
  subscription OnUpdateProject(
    $filter: ModelSubscriptionProjectFilterInput
    $owner: String
  ) {
    onUpdateProject(filter: $filter, owner: $owner) {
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
export const onDeleteProject = /* GraphQL */ `
  subscription OnDeleteProject(
    $filter: ModelSubscriptionProjectFilterInput
    $owner: String
  ) {
    onDeleteProject(filter: $filter, owner: $owner) {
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
export const onCreateKnowledgeAsset = /* GraphQL */ `
  subscription OnCreateKnowledgeAsset(
    $filter: ModelSubscriptionKnowledgeAssetFilterInput
    $owner: String
  ) {
    onCreateKnowledgeAsset(filter: $filter, owner: $owner) {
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
export const onUpdateKnowledgeAsset = /* GraphQL */ `
  subscription OnUpdateKnowledgeAsset(
    $filter: ModelSubscriptionKnowledgeAssetFilterInput
    $owner: String
  ) {
    onUpdateKnowledgeAsset(filter: $filter, owner: $owner) {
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
export const onDeleteKnowledgeAsset = /* GraphQL */ `
  subscription OnDeleteKnowledgeAsset(
    $filter: ModelSubscriptionKnowledgeAssetFilterInput
    $owner: String
  ) {
    onDeleteKnowledgeAsset(filter: $filter, owner: $owner) {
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
