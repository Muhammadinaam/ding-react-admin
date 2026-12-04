import { Button, Card, Form, Input, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { AuthAlternateLink } from "../components/AuthAlternateLink";
import { useAuth } from "../context/AuthProvider";
import { AuthPageLayout } from "../layouts/AuthPageLayout";
import type { LoginPageProps } from "../types";
import { useAdminLabels } from "../i18n/AdminLocaleProvider";

export function LoginPage({
  title: titleProp,
  description: descriptionProp,
  logo,
  brand,
  extraFields,
  showThemeToolbar = true,
  afterLoginPath = "/",
  alternateAuth,
  footer,
}: LoginPageProps) {
  const { login } = useAuth();
  const { labels } = useAdminLabels();
  const title = titleProp ?? labels.signIn;
  // `null`/"" hides the description; only `undefined` falls back to the default text.
  const description = descriptionProp === undefined ? labels.loginDescription : descriptionProp;
  const navigate = useNavigate();
  const brandNode = brand ?? logo;

  const resolvedFooter =
    footer ??
    (alternateAuth ? (
      <AuthAlternateLink
        prompt={alternateAuth.prompt ?? labels.noAccountPrompt}
        linkText={alternateAuth.linkText}
        to={alternateAuth.to}
      />
    ) : null);

  return (
    <AuthPageLayout
      brand={brandNode}
      footer={resolvedFooter}
      showThemeToolbar={showThemeToolbar}
    >
      <Card style={{ width: "100%", maxWidth: 360 }} title={title}>
        {description ? (
          <Typography.Paragraph type="secondary" style={{ marginTop: 0 }}>
            {description}
          </Typography.Paragraph>
        ) : null}
        <Form
          layout="vertical"
          onFinish={async (values: Record<string, unknown>) => {
            await login({
              username: String(values.username ?? ""),
              password: String(values.password ?? ""),
              ...values,
            });
            navigate(afterLoginPath, { replace: true });
          }}
        >
          <Form.Item
            name="username"
            label={labels.username}
            rules={[{ required: true, message: labels.required }]}
          >
            <Input autoComplete="username" />
          </Form.Item>
          <Form.Item
            name="password"
            label={labels.password}
            rules={[{ required: true, message: labels.required }]}
          >
            <Input.Password autoComplete="current-password" />
          </Form.Item>
          {extraFields}
          <Form.Item style={{ marginBottom: 0 }}>
            <Button type="primary" htmlType="submit" block>
              {labels.logIn}
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </AuthPageLayout>
  );
}
