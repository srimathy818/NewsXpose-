from django.urls import path
from .views import (
    predict_text, signup, login_user, get_dashboard_stats, analyze_news,
    create_truth_report, get_truth_reports, interact_with_report, add_report_comment,
    delete_truth_report, get_admin_dashboard_data, get_verification_details, submit_feedback,
    get_infoshield_updates, get_public_activity, newspaper_voice_summary, admin_delete_item,
    health_check
)

urlpatterns = [
    path("predict/", predict_text),
    path("signup/", signup),
    path("login/", login_user),
    path("dashboard-stats/", get_dashboard_stats),
    path("analyze/", analyze_news),
    path("truth-report/create/", create_truth_report),
    path("truth-report/list/", get_truth_reports),
    path("truth-report/interact/", interact_with_report),
    path("truth-report/comment/", add_report_comment),
    path("truth-report/delete/<str:report_id>/", delete_truth_report),
    path("admin/dashboard/", get_admin_dashboard_data),
    path("admin/delete-item/", admin_delete_item),
    path("verify/<str:verification_id>/", get_verification_details),
    path("feedback/submit/", submit_feedback),
    path("infoshield/updates/", get_infoshield_updates),
    path("public-activity/", get_public_activity),
    path("newspaper-summarize/", newspaper_voice_summary),
    path("health/", health_check),
]
