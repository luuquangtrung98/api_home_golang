FROM node:18.12
WORKDIR /api_service
COPY ./package.json /api_service
RUN npm install

COPY . /api_service
RUN apt-get update && apt-get install -y --no-install-recommends alien libaio1 wget && \
    alien -i ./oracle-instantclient-basiclite-21.1.0.0.0-1.x86_64.rpm && \
    alien -i ./oracle-instantclient-devel-21.1.0.0.0-1.x86_64.rpm
ENV LD_LIBRARY_PATH="/usr/lib/oracle/21.1/client64/lib:${LD_LIBRARY_PATH}"
ENV LANG=en_US.UTF-8
ENV DB2CODEPAGE=1208
EXPOSE 8888  
CMD node app.js --prod