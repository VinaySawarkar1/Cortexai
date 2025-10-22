{
  "apps": [
    {
      "name": "cortex-ai-frontend",
      "script": "serve",
      "args": "-s build -l 4001",
      "cwd": "/home/ubuntu/cortex-ai/frontend",
      "env": {
        "PORT": 4001,
        "NODE_ENV": "production"
      },
      "instances": 1,
      "exec_mode": "fork",
      "watch": false,
      "max_memory_restart": "512M",
      "error_file": "/home/ubuntu/logs/cortex-ai-frontend-error.log",
      "out_file": "/home/ubuntu/logs/cortex-ai-frontend-out.log",
      "log_file": "/home/ubuntu/logs/cortex-ai-frontend.log",
      "time": true
    }
  ]
}
