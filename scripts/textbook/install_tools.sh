#!/usr/bin/env bash
# 교재 PDF를 새로 만들어야 할 때만 배포 컴퓨터에 글꼴·프로그램을 깐다 (2026-12-20)
# 교재가 바뀌지 않아 사이트 파일을 다시 쓰는 단계에서는 부르지 않으므로 설치 시간도 아낀다.
# 여러 단계에서 불러도 한 번만 깐다(표시 파일).
#   install_tools.sh       → 한국어 글꼴 + weasyprint·pypdf (교재 PDF)
#   install_tools.sh km    → 위 + 미얀마 글꼴 + python-docx (미얀마인용 교재)
# 배포 컴퓨터는 ubuntu-24.04 고정(deploy.yml) — 26.04의 글자 배치 프로그램은 빠알리 글자를 복사·찾기에서 깨뜨림 (2026-12-30)
set -e
mark=/tmp/.textbook-tools
if [ ! -f $mark ]; then
  sudo apt-get update -qq
  sudo apt-get install -y -qq fonts-noto-cjk libpango-1.0-0 libpangoft2-1.0-0 > /dev/null
  pip install -q weasyprint==70.0 pypdf==6.17.0
  touch $mark
fi
if [ "$1" = km ] && [ ! -f $mark-km ]; then
  sudo apt-get install -y -qq fonts-noto-core > /dev/null
  pip install -q python-docx==1.2.0
  touch $mark-km
fi
