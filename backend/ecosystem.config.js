{
  "apps": [
    {
      "name": "cortex-ai-backend",
      "script": "server.py",
      "interpreter": "python3",
      "cwd": "/home/ubuntu/cortex-ai/backend",
      "env": {
        "PORT": 8001,
        "ENVIRONMENT": "production"
      },
      "env_file": "/home/ubuntu/cortex-ai/backend/production.env",
      "instances": 1,
      "exec_mode": "fork",
      "watch": false,
      "max_memory_restart": "1G",
      "error_file": "/home/ubuntu/logs/cortex-ai-backend-error.log",
      "out_file": "/home/ubuntu/logs/cortex-ai-backend-out.log",
      "log_file": "/home/ubuntu/logs/cortex-ai-backend.log",
      "time": true
    }
  ]
}
