import type { INodeProperties } from 'n8n-workflow';

export const sslCertsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"SSL Certs"
					]
				}
			},
			"options": [
				{
					"name": "SQL SSL Certs Create Ephemeral",
					"value": "SQL SSL Certs Create Ephemeral",
					"action": "SQL SSL Certs Create Ephemeral",
					"description": "Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/createEphemeral"
						}
					}
				},
				{
					"name": "SQL SSL Certs List",
					"value": "SQL SSL Certs List",
					"action": "SQL SSL Certs List",
					"description": "Lists all of the current SSL certificates for the instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/sslCerts"
						}
					}
				},
				{
					"name": "SQL SSL Certs Insert",
					"value": "SQL SSL Certs Insert",
					"action": "SQL SSL Certs Insert",
					"description": "Creates an SSL certificate and returns it along with the private key and server certificate authority. The new certificate will not be usable until the instance is restarted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/sslCerts"
						}
					}
				},
				{
					"name": "SQL SSL Certs Delete",
					"value": "SQL SSL Certs Delete",
					"action": "SQL SSL Certs Delete",
					"description": "Deletes the SSL certificate. For First Generation instances, the certificate remains valid until the instance is restarted.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/sslCerts/{{$parameter[\"sha1Fingerprint\"]}}"
						}
					}
				},
				{
					"name": "SQL SSL Certs Get",
					"value": "SQL SSL Certs Get",
					"action": "SQL SSL Certs Get",
					"description": "Retrieves a particular SSL certificate. Does not include the private key (required for usage). The private key must be saved from the response to initial creation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/sslCerts/{{$parameter[\"sha1Fingerprint\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/createEphemeral",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Create Ephemeral"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the Cloud SQL project.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Create Ephemeral"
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
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Create Ephemeral"
					]
				}
			}
		},
		{
			"displayName": "Access Token",
			"name": "access_token",
			"type": "string",
			"default": "",
			"description": "Access token to include in the signed certificate.",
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
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Create Ephemeral"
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
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Create Ephemeral"
					]
				}
			}
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances/{instance}/sslCerts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs List"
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
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs List"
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
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs List"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/sslCerts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Insert"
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
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Insert"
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
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Insert"
					]
				}
			}
		},
		{
			"displayName": "Common Name",
			"name": "commonName",
			"type": "string",
			"default": "",
			"description": "User supplied name. Must be a distinct name from the other certificates for this instance.",
			"routing": {
				"send": {
					"property": "commonName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Insert"
					]
				}
			}
		},
		{
			"displayName": "DELETE /sql/v1beta4/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Delete"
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
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Delete"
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
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Delete"
					]
				}
			}
		},
		{
			"displayName": "Sha 1 Fingerprint",
			"name": "sha1Fingerprint",
			"required": true,
			"description": "Sha1 FingerPrint.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Get"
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
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Get"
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
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Get"
					]
				}
			}
		},
		{
			"displayName": "Sha 1 Fingerprint",
			"name": "sha1Fingerprint",
			"required": true,
			"description": "Sha1 FingerPrint.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SSL Certs"
					],
					"operation": [
						"SQL SSL Certs Get"
					]
				}
			}
		},
];
