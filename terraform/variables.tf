variable "container_name" {
  type    = string
  default = "student-app-terraform"
}

variable "network_name" {
  type    = string
  default = "student-net"
}

variable "external_port" {
  type    = number
  default = 8081
}