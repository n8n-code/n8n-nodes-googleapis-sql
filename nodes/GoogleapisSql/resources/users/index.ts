import type { INodeProperties } from 'n8n-workflow';

export const usersDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					]
				}
			},
			"options": [
				{
					"name": "SQL Users Delete",
					"value": "SQL Users Delete",
					"action": "SQL Users Delete",
					"description": "Deletes a user from a Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/users"
						}
					}
				},
				{
					"name": "SQL Users List",
					"value": "SQL Users List",
					"action": "SQL Users List",
					"description": "Lists users in the specified Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/users"
						}
					}
				},
				{
					"name": "SQL Users Insert",
					"value": "SQL Users Insert",
					"action": "SQL Users Insert",
					"description": "Creates a new user in a Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/users"
						}
					}
				},
				{
					"name": "SQL Users Update",
					"value": "SQL Users Update",
					"action": "SQL Users Update",
					"description": "Updates an existing user in a Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/users"
						}
					}
				},
				{
					"name": "SQL Users Get",
					"value": "SQL Users Get",
					"action": "SQL Users Get",
					"description": "Retrieves a resource containing information about a user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/users/{{$parameter[\"name\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /sql/v1beta4/projects/{project}/instances/{instance}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Delete"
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
						"Users"
					],
					"operation": [
						"SQL Users Delete"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Database instance ID. This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Delete"
					]
				}
			}
		},
		{
			"displayName": "Host",
			"name": "host",
			"description": "Host of the user in the instance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "host",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "Name of the user in the instance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances/{instance}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users List"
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
						"Users"
					],
					"operation": [
						"SQL Users List"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Database instance ID. This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users List"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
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
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Database instance ID. This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "Dual Password Type",
			"name": "dualPasswordType",
			"type": "options",
			"default": "DUAL_PASSWORD_TYPE_UNSPECIFIED",
			"description": "Dual password status for the user.",
			"options": [
				{
					"name": "DUAL PASSWORD TYPE UNSPECIFIED",
					"value": "DUAL_PASSWORD_TYPE_UNSPECIFIED"
				},
				{
					"name": "NO MODIFY DUAL PASSWORD",
					"value": "NO_MODIFY_DUAL_PASSWORD"
				},
				{
					"name": "NO DUAL PASSWORD",
					"value": "NO_DUAL_PASSWORD"
				},
				{
					"name": "DUAL PASSWORD",
					"value": "DUAL_PASSWORD"
				}
			],
			"routing": {
				"send": {
					"property": "dualPasswordType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "This field is deprecated and will be removed from a future version of the API.",
			"routing": {
				"send": {
					"property": "etag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "Host",
			"name": "host",
			"type": "string",
			"default": "",
			"description": "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
			"routing": {
				"send": {
					"property": "host",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"type": "string",
			"default": "",
			"description": "The name of the Cloud SQL instance. This does not include the project ID. Can be omitted for *update* because it is already specified on the URL.",
			"routing": {
				"send": {
					"property": "instance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "",
			"description": "This is always `sql#user`.",
			"routing": {
				"send": {
					"property": "kind",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"description": "The password for the user.",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "Password Policy",
			"name": "passwordPolicy",
			"type": "json",
			"default": "{\n  \"status\": {}\n}",
			"description": "User level password validation policy.",
			"routing": {
				"send": {
					"property": "passwordPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable. Can be omitted for *update* because it is already specified on the URL.",
			"routing": {
				"send": {
					"property": "project",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "Sqlserver User Details",
			"name": "sqlserverUserDetails",
			"type": "json",
			"default": "{\n  \"serverRoles\": [\n    null\n  ]\n}",
			"description": "Represents a Sql Server user on the Cloud SQL instance.",
			"routing": {
				"send": {
					"property": "sqlserverUserDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "BUILT_IN",
			"description": "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
			"options": [
				{
					"name": "BUILT IN",
					"value": "BUILT_IN"
				},
				{
					"name": "CLOUD IAM USER",
					"value": "CLOUD_IAM_USER"
				},
				{
					"name": "CLOUD IAM SERVICE ACCOUNT",
					"value": "CLOUD_IAM_SERVICE_ACCOUNT"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Insert"
					]
				}
			}
		},
		{
			"displayName": "PUT /sql/v1beta4/projects/{project}/instances/{instance}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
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
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Database instance ID. This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Host",
			"name": "host",
			"description": "Optional. Host of the user in the instance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "host",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "Name of the user in the instance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Dual Password Type",
			"name": "dualPasswordType",
			"type": "options",
			"default": "DUAL_PASSWORD_TYPE_UNSPECIFIED",
			"description": "Dual password status for the user.",
			"options": [
				{
					"name": "DUAL PASSWORD TYPE UNSPECIFIED",
					"value": "DUAL_PASSWORD_TYPE_UNSPECIFIED"
				},
				{
					"name": "NO MODIFY DUAL PASSWORD",
					"value": "NO_MODIFY_DUAL_PASSWORD"
				},
				{
					"name": "NO DUAL PASSWORD",
					"value": "NO_DUAL_PASSWORD"
				},
				{
					"name": "DUAL PASSWORD",
					"value": "DUAL_PASSWORD"
				}
			],
			"routing": {
				"send": {
					"property": "dualPasswordType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "This field is deprecated and will be removed from a future version of the API.",
			"routing": {
				"send": {
					"property": "etag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Host",
			"name": "host",
			"type": "string",
			"default": "",
			"description": "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
			"routing": {
				"send": {
					"property": "host",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"type": "string",
			"default": "",
			"description": "The name of the Cloud SQL instance. This does not include the project ID. Can be omitted for *update* because it is already specified on the URL.",
			"routing": {
				"send": {
					"property": "instance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "",
			"description": "This is always `sql#user`.",
			"routing": {
				"send": {
					"property": "kind",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"description": "The password for the user.",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Password Policy",
			"name": "passwordPolicy",
			"type": "json",
			"default": "{\n  \"status\": {}\n}",
			"description": "User level password validation policy.",
			"routing": {
				"send": {
					"property": "passwordPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable. Can be omitted for *update* because it is already specified on the URL.",
			"routing": {
				"send": {
					"property": "project",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Sqlserver User Details",
			"name": "sqlserverUserDetails",
			"type": "json",
			"default": "{\n  \"serverRoles\": [\n    null\n  ]\n}",
			"description": "Represents a Sql Server user on the Cloud SQL instance.",
			"routing": {
				"send": {
					"property": "sqlserverUserDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "BUILT_IN",
			"description": "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
			"options": [
				{
					"name": "BUILT IN",
					"value": "BUILT_IN"
				},
				{
					"name": "CLOUD IAM USER",
					"value": "CLOUD_IAM_USER"
				},
				{
					"name": "CLOUD IAM SERVICE ACCOUNT",
					"value": "CLOUD_IAM_SERVICE_ACCOUNT"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Update"
					]
				}
			}
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances/{instance}/users/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Get"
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
						"Users"
					],
					"operation": [
						"SQL Users Get"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Database instance ID. This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "User of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Get"
					]
				}
			}
		},
		{
			"displayName": "Host",
			"name": "host",
			"description": "Host of a user of the instance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "host",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"SQL Users Get"
					]
				}
			}
		},
];
