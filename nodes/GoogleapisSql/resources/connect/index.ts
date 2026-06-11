import type { INodeProperties } from 'n8n-workflow';

export const connectDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Connect"
					]
				}
			},
			"options": [
				{
					"name": "SQL Connect Get",
					"value": "SQL Connect Get",
					"action": "SQL Connect Get",
					"description": "Retrieves connect settings about a Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/connectSettings"
						}
					}
				},
				{
					"name": "SQL Connect Generate Ephemeral",
					"value": "SQL Connect Generate Ephemeral",
					"action": "SQL Connect Generate Ephemeral",
					"description": "Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}:generateEphemeralCert"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances/{instance}/connectSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect"
					],
					"operation": [
						"SQL Connect Get"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the project that contains the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect"
					],
					"operation": [
						"SQL Connect Get"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Cloud SQL instance ID. This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect"
					],
					"operation": [
						"SQL Connect Get"
					]
				}
			}
		},
		{
			"displayName": "Read Time",
			"name": "readTime",
			"description": "Optional. Optional snapshot read timestamp to trade freshness for performance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "readTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect"
					],
					"operation": [
						"SQL Connect Get"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}:generateEphemeralCert",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect"
					],
					"operation": [
						"SQL Connect Generate Ephemeral"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the project that contains the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect"
					],
					"operation": [
						"SQL Connect Generate Ephemeral"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Cloud SQL instance ID. This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connect"
					],
					"operation": [
						"SQL Connect Generate Ephemeral"
					]
				}
			}
		},
		{
			"displayName": "Access Token",
			"name": "access_token",
			"type": "string",
			"default": "",
			"description": "Optional. Access token to include in the signed certificate.",
			"routing": {
				"send": {
					"property": "access_token",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect"
					],
					"operation": [
						"SQL Connect Generate Ephemeral"
					]
				}
			}
		},
		{
			"displayName": "Public Key",
			"name": "public_key",
			"type": "string",
			"default": "",
			"description": "PEM encoded public key to include in the signed certificate.",
			"routing": {
				"send": {
					"property": "public_key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect"
					],
					"operation": [
						"SQL Connect Generate Ephemeral"
					]
				}
			}
		},
		{
			"displayName": "Read Time",
			"name": "readTime",
			"type": "string",
			"default": "",
			"description": "Optional. Optional snapshot read timestamp to trade freshness for performance.",
			"routing": {
				"send": {
					"property": "readTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect"
					],
					"operation": [
						"SQL Connect Generate Ephemeral"
					]
				}
			}
		},
		{
			"displayName": "Valid Duration",
			"name": "validDuration",
			"type": "string",
			"default": "",
			"description": "Optional. If set, it will contain the cert valid duration.",
			"routing": {
				"send": {
					"property": "validDuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connect"
					],
					"operation": [
						"SQL Connect Generate Ephemeral"
					]
				}
			}
		},
];
