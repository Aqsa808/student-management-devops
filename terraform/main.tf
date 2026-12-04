terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {
  # Sirf tab uncomment karein agar terraform plan/apply mein Docker se connect na ho:
  # host = "npipe:////.//pipe//docker_engine"
}

resource "docker_network" "app_net" {
  name = var.network_name
}

resource "docker_image" "app" {
  name = "student-app-tf:latest"
  build {
    context = "${path.module}/.."
  }
}

resource "docker_container" "app" {
  name  = var.container_name
  image = docker_image.app.image_id

  ports {
    internal = 3000
    external = var.external_port
  }

  networks_advanced {
    name = docker_network.app_net.name
  }
}
