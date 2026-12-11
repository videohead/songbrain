Review the files in .github/ and follow the instructions to help build and enhance this project.

## Testing

Use the shared [test-utilities](../test-utilities/) Docker image:

```bash
docker run --rm -v /opt/dev-projects/songbrain:/opt/dev-projects/songbrain:ro \
  -w /opt/dev-projects/songbrain test-utilities pytest
```