/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getScene = /* GraphQL */ `
  query GetScene($id: ID!) {
    getScene(id: $id) {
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
export const listScenes = /* GraphQL */ `
  query ListScenes(
    $filter: ModelSceneFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listScenes(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getProject = /* GraphQL */ `
  query GetProject($id: ID!) {
    getProject(id: $id) {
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
export const listProjects = /* GraphQL */ `
  query ListProjects(
    $filter: ModelProjectFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listProjects(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        name
        description
        createdAt
        updatedAt
        owner
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getKnowledgeAsset = /* GraphQL */ `
  query GetKnowledgeAsset($id: ID!) {
    getKnowledgeAsset(id: $id) {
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
export const listKnowledgeAssets = /* GraphQL */ `
  query ListKnowledgeAssets(
    $filter: ModelKnowledgeAssetFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listKnowledgeAssets(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
