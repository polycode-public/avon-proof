// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Polycode Limited

// The site: one Lambda function behind an HTTP API, which answers with the files of site/public/. It stores nothing but logs.

import { fileURLToPath } from "node:url";
import { CfnOutput, Duration, RemovalPolicy, Stack } from "aws-cdk-lib";
import { HttpApi, HttpRoute, HttpRouteKey, HttpStage } from "aws-cdk-lib/aws-apigatewayv2";
import { HttpLambdaIntegration } from "aws-cdk-lib/aws-apigatewayv2-integrations";
import * as iam from "aws-cdk-lib/aws-iam";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as logs from "aws-cdk-lib/aws-logs";
import { ask } from "../lib/proof.mjs";

export function create(app, { id, env, names }) {
  const stack = new Stack(app, id, { env, description: `${names.project}: the site` });

  const logGroup = new logs.LogGroup(stack, "Log", {
    logGroupName: `/aws/lambda/${id}`,
    retention: logs.RetentionDays.TWO_WEEKS,
    removalPolicy: RemovalPolicy.DESTROY,
  });
  // A role of its own, because the managed policy that Lambda uses otherwise can write to each log of the account.
  const role = new iam.Role(stack, "Role", { assumedBy: new iam.ServicePrincipal("lambda.amazonaws.com"), description: `${id}: the function` });
  logGroup.grantWrite(role);

  const pages = new lambda.Function(stack, "Function", {
    functionName: id,
    runtime: lambda.Runtime.NODEJS_24_X,
    architecture: lambda.Architecture.ARM_64,
    memorySize: 256,
    timeout: Duration.seconds(10),
    code: lambda.Code.fromAsset(fileURLToPath(new URL("../../site", import.meta.url)), { exclude: ["server.js"] }),
    handler: "index.handler",
    role,
    logGroup,
  });

  const api = new HttpApi(stack, "Api", { apiName: id, createDefaultStage: false });
  // The address is public, so the throttle is the limit of what a stranger can cost. One visit is about 6 requests.
  new HttpStage(stack, "Stage", { httpApi: api, stageName: "$default", autoDeploy: true, throttle: { rateLimit: 50, burstLimit: 100 } });
  new HttpRoute(stack, "Route", { httpApi: api, routeKey: HttpRouteKey.DEFAULT, integration: new HttpLambdaIntegration("Integration", pages) });

  new CfnOutput(stack, "Url", { value: api.apiEndpoint });
  return stack;
}

export async function prove({ Url }) {
  const { text } = await ask(Url);
  if (!text.includes("<h1>Bat &amp; Rally</h1>")) throw new Error(`${Url} answered ${text.slice(0, 200)}`);
  await ask(`${Url}/no-such-page`, { status: [404] });
  return `${Url} shows the page of the game`;
}
